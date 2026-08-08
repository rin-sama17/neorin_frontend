'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function NumberField({
    name,
    label,
    placeholder,
    min,
    max,
    step,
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
            <input
                id={name}
                type="number"
                {...field}
                {...props}
                placeholder={placeholder}
                disabled={disabled}
                min={min}
                max={max}
                step={step}
                className={cn(
                    'input w-full text-sm',
                    disabled && 'opacity-50 cursor-not-allowed',
                    meta.touched && meta.error && 'ring-red-300 focus:ring-red-400',
                    className,
                )}
            />
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
