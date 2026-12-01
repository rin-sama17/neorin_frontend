'use client'

import { cn } from '@/lib/utils'

export function Card({ children, className, hover = false, ...props }) {
    return (
        <div
            className={cn(
                'bg-white rounded-2xl shadow-card p-5',
                hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-hover cursor-pointer',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    )
}

export function DashboardCard({ children, className }) {
    return (
        <div
            className={cn(
                'bg-white rounded-2xl shadow-card p-5 md:p-6',
                className,
            )}
        >
            {children}
        </div>
    )
}
