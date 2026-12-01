'use client'

import { cn } from '@/lib/utils'

const alignments = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
}

export default function FormActions({ children, className, align = 'left' }) {
    return (
        <div
            className={cn(
                'flex items-center gap-3 mt-8 pt-6 border-t border-slate-100 sticky bottom-0 bg-white pb-4',
                alignments[align] || alignments.left,
                className,
            )}
        >
            {children}
        </div>
    )
}
