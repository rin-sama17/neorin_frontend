'use client'

import { forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(function Input(
    {
        label,
        error,
        helperText,
        icon,
        suffix,
        className,
        containerClassName,
        ...props
    },
    ref,
) {
    return (
        <div className={cn('w-full', containerClassName)}>
            {label && (
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                        {icon}
                    </span>
                )}
                <input
                    ref={ref}
                    className={cn(
                        'input',
                        icon && 'pr-10',
                        suffix && 'pl-16',
                        error && 'ring-red-300 focus:ring-red-400',
                        className,
                    )}
                    {...props}
                />
                {suffix && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 pointer-events-none">
                        {suffix}
                    </span>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-500 mt-1">{error}</p>
            )}
            {helperText && !error && (
                <p className="text-xs text-slate-400 mt-1">{helperText}</p>
            )}
        </div>
    )
})

export default Input

const PasswordInput = forwardRef(function PasswordInput(
    { label, error, className, ...props },
    ref,
) {
    const [visible, setVisible] = useState(false)

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    ref={ref}
                    type={visible ? 'text' : 'password'}
                    className={cn(
                        'input pr-4 pl-11',
                        error && 'ring-red-300 focus:ring-red-400',
                        className,
                    )}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setVisible(v => !v)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    tabIndex={-1}
                >
                    {visible ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    )}
                </button>
            </div>
            {error && (
                <p className="text-sm text-red-500 mt-1">{error}</p>
            )}
        </div>
    )
})

export { PasswordInput }
