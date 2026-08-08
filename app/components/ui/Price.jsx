'use client'

import { cn } from '@/lib/utils'

export function Price({ amount, originalAmount, className, size = 'md' }) {
    const sizes = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl',
    }

    return (
        <div className={cn('flex items-baseline gap-2', className)}>
            <span className={cn('font-bold text-primary', sizes[size])}>
                {Number(amount).toLocaleString('fa-IR')} تومان
            </span>
            {originalAmount && originalAmount > amount && (
                <span className="text-sm text-slate-400 line-through">
                    {Number(originalAmount).toLocaleString('fa-IR')}
                </span>
            )}
        </div>
    )
}
