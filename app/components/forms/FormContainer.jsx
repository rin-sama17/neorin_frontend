'use client'

import { cn } from '@/lib/utils'

export default function FormContainer({ title, subtitle, children, className }) {
    return (
        <div className={cn('card', className)}>
            {(title || subtitle) && (
                <div className="mb-6">
                    {title && (
                        <h2 className="text-lg font-semibold text-text-primary">
                            {title}
                        </h2>
                    )}
                    {subtitle && (
                        <p className="text-sm text-text-secondary mt-1">
                            {subtitle}
                        </p>
                    )}
                </div>
            )}
            {children}
        </div>
    )
}
