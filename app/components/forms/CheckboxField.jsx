'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function CheckboxField({
    name,
    label,
    description,
    disabled,
    className,
    ...props
}) {
    const [field, meta] = useField({ name, type: 'checkbox' })

    return (
        <div className="w-full">
            <label
                className={cn(
                    'inline-flex items-center gap-2.5 cursor-pointer select-none',
                    disabled && 'opacity-50 cursor-not-allowed',
                    className,
                )}
            >
                <span className="relative flex items-center justify-center shrink-0">
                    <input
                        type="checkbox"
                        {...field}
                        {...props}
                        id={name}
                        disabled={disabled}
                        className="sr-only peer"
                    />
                    <span className="w-5 h-5 rounded-md border-2 border-slate-300 peer-checked:border-primary peer-checked:bg-primary transition-all duration-200 flex items-center justify-center">
                        {field.checked && (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        )}
                    </span>
                </span>
                <span className="flex flex-col">
                    {label && (
                        <span className="text-sm text-text-primary">{label}</span>
                    )}
                    {description && (
                        <span className="text-xs text-text-secondary">{description}</span>
                    )}
                </span>
            </label>
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1 mr-7">{meta.error}</p>
            )}
        </div>
    )
}
