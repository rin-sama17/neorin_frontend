'use client'

import { useEffect, useRef } from 'react'
import { useField, useFormikContext } from 'formik'
import { cn, slugify } from '@/lib/utils'

export default function SlugField({
    name,
    label,
    watchField,
    placeholder,
    required,
    disabled,
    className,
    ...props
}) {
    const [field, meta] = useField(name)
    const { values, setFieldValue } = useFormikContext()
    const manual = useRef(false)
    const lastAuto = useRef(null)

    const watchedValue = values?.[watchField] || ''

    useEffect(() => {
        if (!watchField || manual.current) return

        const slug = slugify(watchedValue)

        if (field.value && field.value !== lastAuto.current) {
            manual.current = true
            return
        }

        lastAuto.current = slug
        if (slug !== field.value) setFieldValue(name, slug)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [watchedValue])

    const handleChange = e => {
        manual.current = true
        field.onChange(e)
    }

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={name} className="label">
                    {label}
                    {required && <span className="text-red-400 mr-0.5">*</span>}
                </label>
            )}
            <input
                id={name}
                {...field}
                {...props}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={disabled}
                dir="ltr"
                className={cn(
                    'input w-full text-sm text-left',
                    disabled && 'opacity-50 cursor-not-allowed',
                    meta.touched && meta.error && 'ring-red-300 focus:ring-red-400',
                    className,
                )}
            />
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
