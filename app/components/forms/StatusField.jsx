'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

const statusOptions = [
    { value: 'active', label: 'فعال' },
    { value: 'inactive', label: 'غیرفعال' },
]

export default function StatusField({
    name = 'status',
    label = 'وضعیت',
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
            <select
                id={name}
                {...field}
                {...props}
                disabled={disabled}
                value={field.value ?? ''}
                className={cn(
                    'input w-full text-sm',
                    disabled && 'opacity-50 cursor-not-allowed',
                    !field.value && 'text-slate-400',
                    meta.touched && meta.error && 'ring-red-300 focus:ring-red-400',
                )}
            >
                <option value="" disabled hidden>
                    انتخاب کنید
                </option>
                {statusOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
