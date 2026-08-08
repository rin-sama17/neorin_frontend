'use client'

import { cn } from '@/lib/utils'

const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
}

export default function FormGrid({ cols = 2, children, className }) {
    return (
        <div className={cn('grid gap-4', gridCols[cols] || gridCols[2], className)}>
            {children}
        </div>
    )
}
