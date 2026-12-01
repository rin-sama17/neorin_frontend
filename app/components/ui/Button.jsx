'use client'

import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-sm hover:shadow-md',
    secondary: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
    outline: 'border border-slate-200 text-text-primary hover:bg-slate-50 hover:border-slate-300',
    ghost: 'text-text-secondary hover:bg-slate-100 hover:text-text-primary',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100',
}

const sizes = {
    sm: 'h-9 px-3 text-xs rounded-lg gap-1.5',
    md: 'h-11 px-5 text-sm rounded-xl gap-2',
    lg: 'h-14 px-8 text-base rounded-2xl gap-2.5',
    icon: 'h-10 w-10 rounded-xl p-0',
}

const Button = forwardRef(function Button(
    {
        variant = 'primary',
        size = 'md',
        className,
        disabled,
        loading,
        children,
        ...props
    },
    ref,
) {
    return (
        <button
            ref={ref}
            disabled={disabled || loading}
            className={cn(
                'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                sizes[size],
                className,
            )}
            {...props}
        >
            {loading && (
                <svg
                    className="animate-spin h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                </svg>
            )}
            {children}
        </button>
    )
})

export default Button
