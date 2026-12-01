'use client'

import { cn } from '@/lib/utils'

export function EmptyState({
    icon,
    title,
    description,
    actionLabel,
    actionHref,
    onAction,
    className,
}) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-16 px-6 text-center',
                className,
            )}
        >
            {icon && (
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5 text-slate-300">
                    {icon}
                </div>
            )}
            {title && (
                <h3 className="text-base font-semibold text-text-primary mb-2">
                    {title}
                </h3>
            )}
            {description && (
                <p className="text-sm text-text-secondary max-w-sm mb-6">
                    {description}
                </p>
            )}
            {actionLabel && (actionHref || onAction) && (
                actionHref ? (
                    <a
                        href={actionHref}
                        className="btn btn-primary"
                    >
                        {actionLabel}
                    </a>
                ) : (
                    <button onClick={onAction} className="btn btn-primary">
                        {actionLabel}
                    </button>
                )
            )}
        </div>
    )
}
