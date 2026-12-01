'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Textarea = forwardRef(function Textarea(
    { label, error, helperText, className, containerClassName, ...props },
    ref,
) {
    return (
        <div className={cn('w-full', containerClassName)}>
            {label && (
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                className={cn(
                    'input min-h-[100px] resize-y',
                    error && 'ring-red-300 focus:ring-red-400',
                    className,
                )}
                {...props}
            />
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
            {helperText && !error && (
                <p className="text-xs text-slate-400 mt-1">{helperText}</p>
            )}
        </div>
    )
})

export default Textarea
