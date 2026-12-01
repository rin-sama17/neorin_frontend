'use client'

import { forwardRef, useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

const Select = forwardRef(function Select(
    {
        label,
        error,
        placeholder = 'انتخاب کنید',
        options = [],
        value,
        onChange,
        multiple = false,
        showColor = false,
        containerClassName,
        disabled,
    },
    ref,
) {
    const [open, setOpen] = useState(false)
    const containerRef = useRef(null)

    useEffect(() => {
        const handler = e => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const getLabel = option => option?.name ?? option?.title ?? option?.label ?? ''
    const getColor = option => option?.hex ?? option?.color ?? null

    const isSelected = id => (multiple ? (value || []).includes(id) : value === id)

    const toggle = id => {
        if (multiple) {
            const current = value || []
            const updated = current.includes(id)
                ? current.filter(v => v !== id)
                : [...current, id]
            onChange(updated)
        } else {
            onChange(id)
            setOpen(false)
        }
    }

    const selectedLabels = multiple
        ? (options || []).filter(o => (value || []).includes(o.id))
        : (options || []).filter(o => o.id === value)

    const hasValue = multiple ? (value || []).length > 0 : value != null

    return (
        <div ref={containerRef} className={cn('relative w-full', containerClassName)}>
            {label && (
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                    {label}
                </label>
            )}

            <button
                type="button"
                ref={ref}
                onClick={() => !disabled && setOpen(v => !v)}
                disabled={disabled}
                className={cn(
                    'input flex items-center justify-between gap-2 cursor-pointer text-left w-full',
                    open && 'ring-2 ring-primary/30 border-primary',
                    error && 'ring-red-300',
                    disabled && 'opacity-50 cursor-not-allowed',
                )}
            >
                <div className="flex flex-wrap gap-1.5 flex-1">
                    {!hasValue ? (
                        <span className="text-sm text-slate-400">{placeholder}</span>
                    ) : multiple ? (
                        selectedLabels.map(o => (
                            <span
                                key={o.id}
                                className="inline-flex items-center gap-1.5 bg-slate-100 text-text-secondary text-xs px-2 py-1 rounded-lg"
                            >
                                {showColor && getColor(o) && (
                                    <span
                                        className="w-3 h-3 rounded-full shrink-0 ring-1 ring-black/10"
                                        style={{ background: getColor(o) }}
                                    />
                                )}
                                {getLabel(o)}
                                <button
                                    type="button"
                                    onClick={e => {
                                        e.stopPropagation()
                                        toggle(o.id)
                                    }}
                                    className="text-slate-400 hover:text-slate-600 leading-none"
                                >
                                    ×
                                </button>
                            </span>
                        ))
                    ) : (
                        <span className="flex items-center gap-2 text-sm text-text-primary">
                            {showColor && getColor(selectedLabels[0]) && (
                                <span
                                    className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/10"
                                    style={{ background: getColor(selectedLabels[0]) }}
                                />
                            )}
                            {getLabel(selectedLabels[0])}
                        </span>
                    )}
                </div>

                <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={cn('shrink-0 text-slate-400 transition-transform', open && 'rotate-180')}
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {open && (
                <div className="absolute z-50 mt-1.5 bg-white border border-slate-200 w-full rounded-xl shadow-lg overflow-hidden">
                    <div className="p-1.5 max-h-56 overflow-y-auto">
                        {(options || []).map(option => {
                            const active = isSelected(option.id)
                            return (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => toggle(option.id)}
                                    className={cn(
                                        'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-right',
                                        active
                                            ? 'bg-primary/5 text-primary'
                                            : 'hover:bg-slate-50 text-text-primary',
                                    )}
                                >
                                    <div className="flex items-center gap-2.5">
                                        {showColor && getColor(option) && (
                                            <span
                                                className="w-5 h-5 rounded-full shrink-0 ring-1 ring-black/10"
                                                style={{ background: getColor(option) }}
                                            />
                                        )}
                                        <span>{getLabel(option)}</span>
                                    </div>
                                    {active && (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>
            )}

            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
        </div>
    )
})

export default Select
