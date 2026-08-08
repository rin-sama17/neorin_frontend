'use client'

import { cn } from '@/lib/utils'

const variants = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    success: 'bg-green-50 text-green-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
    info: 'bg-blue-50 text-blue-700',
    neutral: 'bg-slate-100 text-slate-600',
}

export function Badge({ variant = 'neutral', children, className, dot = false }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
                variants[variant],
                className,
            )}
        >
            {dot && (
                <span
                    className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        variant === 'success' && 'bg-green-500',
                        variant === 'warning' && 'bg-amber-500',
                        variant === 'danger' && 'bg-red-500',
                        variant === 'info' && 'bg-blue-500',
                        variant === 'primary' && 'bg-primary',
                        variant === 'secondary' && 'bg-secondary',
                        variant === 'neutral' && 'bg-slate-400',
                    )}
                />
            )}
            {children}
        </span>
    )
}
