'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function SwitchField({
    name,
    label,
    description,
    disabled,
    className,
    ...props
}) {
    const [field, meta] = useField({ name, type: 'checkbox' })

    return (
        <div className={cn('w-full', className)}>
            <label
                className={cn(
                    'inline-flex items-center gap-3 cursor-pointer select-none',
                    disabled && 'opacity-50 cursor-not-allowed',
                )}
            >
                <span className="relative inline-flex items-center">
                    <input
                        type="checkbox"
                        {...field}
                        {...props}
                        id={name}
                        disabled={disabled}
                        className="sr-only peer"
                    />
                    <span className="w-10 h-6 rounded-full bg-slate-300 peer-checked:bg-primary transition-colors duration-200" />
                    <span className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 peer-checked:translate-x-[-16px]" />
                </span>
                <span className="flex flex-col">
                    {label && (
                        <span className="text-sm font-medium text-text-primary">{label}</span>
                    )}
                    {description && (
                        <span className="text-xs text-text-secondary">{description}</span>
                    )}
                </span>
            </label>
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1 mr-13">{meta.error}</p>
            )}
        </div>
    )
}
