'use client'

import { useCallback, useRef, useState } from 'react'
import { useField } from 'formik'
import { cn } from '@/lib/utils'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 5 * 1024 * 1024

export default function ImageUploader({
    name,
    label,
    currentImage,
    required,
    disabled,
    className,
    ...props
}) {
    const [, meta, helpers] = useField(name)
    const inputRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const [error, setError] = useState(null)

    const handleFile = useCallback(
        file => {
            setError(null)
            if (!file) return

            if (!ACCEPTED_TYPES.includes(file.type)) {
                setError('فرمت فایل باید JPG، PNG، WEBP یا GIF باشد')
                return
            }

            if (file.size > MAX_SIZE) {
                setError('حجم فایل باید کمتر از ۵ مگابایت باشد')
                return
            }

            helpers.setValue(file)
            setPreview(URL.createObjectURL(file))
        },
        [helpers],
    )

    const handleDrop = useCallback(
        e => {
            e.preventDefault()
            const file = e.dataTransfer.files?.[0]
            handleFile(file)
        },
        [handleFile],
    )

    const handleChange = useCallback(
        e => {
            const file = e.currentTarget.files?.[0]
            handleFile(file)
        },
        [handleFile],
    )

    const handleClear = useCallback(() => {
        helpers.setValue(null)
        setPreview(null)
        setError(null)
        if (inputRef.current) inputRef.current.value = ''
    }, [helpers])

    const hasValue = preview || currentImage

    return (
        <div className={cn('w-full', className)}>
            {label && (
                <label className="label">
                    {label}
                    {required && <span className="text-red-400 mr-0.5">*</span>}
                </label>
            )}
            <div
                onDragOver={e => e.preventDefault()}
                onDrop={handleDrop}
                className={cn(
                    'relative h-48 rounded-2xl border-2 border-dashed border-slate-200 transition-all overflow-hidden',
                    !disabled && !hasValue && 'hover:border-primary/50 hover:bg-primary/5',
                    disabled && 'opacity-50 cursor-not-allowed',
                )}
            >
                {hasValue ? (
                    <>
                        <div
                            className="absolute inset-0 bg-center bg-cover"
                            style={{
                                backgroundImage: `url(${
                                    preview || currentImage
                                })`,
                            }}
                        />
                        {!disabled && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="absolute inset-0 z-10 bg-white/70 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-red-600"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                </svg>
                                حذف تصویر
                            </button>
                        )}
                    </>
                ) : (
                    <label
                        htmlFor={name}
                        className={cn(
                            'h-full w-full flex flex-col items-center justify-center cursor-pointer',
                            disabled ? 'cursor-not-allowed' : 'cursor-pointer',
                        )}
                    >
                        <svg className="w-10 h-10 text-slate-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                        </svg>
                        <span className="text-sm text-slate-500">
                            کلیک کنید یا فایل را اینجا رها کنید
                        </span>
                        <span className="text-xs text-slate-400 mt-1">
                            JPG, PNG, WEBP (حداکثر ۵ مگابایت)
                        </span>
                    </label>
                )}
                <input
                    ref={inputRef}
                    hidden
                    id={name}
                    name={name}
                    type="file"
                    accept="image/*"
                    disabled={disabled}
                    onChange={handleChange}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
