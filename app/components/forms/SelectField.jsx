'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function SelectField({
    name,
    label,
    options = [],
    placeholder = 'انتخاب کنید',
    required,
    disabled,
    className,
    ...props
}) {
    const [field, meta] = useField(name)

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={name} className="label">
                    {label}
                    {required && <span className="text-red-400 mr-0.5">*</span>}
                </label>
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
                    className,
                )}
            >
                <option value="" disabled hidden>
                    {placeholder}
                </option>
                {options.map(opt => (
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
