'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function SortField({
    name = 'sort',
    label = 'ترتیب نمایش',
    disabled,
    className,
    ...props
}) {
    const [field, meta] = useField(name)

    return (
        <div className={cn('w-full', className)}>
            {label && (
                <label htmlFor={name} className="label">{label}</label>
            )}
            <input
                id={name}
                type="number"
                {...field}
                {...props}
                disabled={disabled}
                min={0}
                step={1}
                className={cn(
                    'input w-full text-sm',
                    disabled && 'opacity-50 cursor-not-allowed',
                    meta.touched && meta.error && 'ring-red-300 focus:ring-red-400',
                )}
            />
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
