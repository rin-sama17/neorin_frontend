'use client'

import { cn } from '@/lib/utils'

export default function FormSection({ title, description, children, className }) {
    return (
        <div className={cn('border-t border-slate-100 pt-6 mt-6 first:border-0 first:pt-0 first:mt-0', className)}>
            {title && (
                <h3 className="text-base font-semibold text-text-primary mb-1">
                    {title}
                </h3>
            )}
            {description && (
                <p className="text-sm text-text-secondary mb-4">{description}</p>
            )}
            {children}
        </div>
    )
}
