'use client'

import { useField } from 'formik'
import { cn } from '@/lib/utils'

export default function RadioField({
    name,
    label,
    options = [],
    disabled,
    inline,
    className,
    ...props
}) {
    const [field, meta] = useField(name)

    return (
        <div className={cn('w-full', className)}>
            {label && <p className="label mb-2">{label}</p>}
            <div className={cn('space-y-2', inline && 'flex items-center gap-4 space-y-0')}>
                {options.map(option => (
                    <label
                        key={option.value}
                        className={cn(
                            'flex items-center gap-2.5 cursor-pointer select-none',
                            disabled && 'opacity-50 cursor-not-allowed',
                        )}
                    >
                        <span className="relative flex items-center justify-center shrink-0">
                            <input
                                type="radio"
                                {...field}
                                {...props}
                                value={option.value}
                                checked={field.value === option.value}
                                disabled={disabled}
                                className="sr-only peer"
                            />
                            <span className="w-5 h-5 rounded-full border-2 border-slate-300 peer-checked:border-primary transition-all duration-200 flex items-center justify-center">
                                {field.value === option.value && (
                                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                                )}
                            </span>
                        </span>
                        <span className="text-sm text-text-primary">{option.label}</span>
                    </label>
                ))}
            </div>
            {meta.touched && meta.error && (
                <p className="text-xs text-red-500 mt-1">{meta.error}</p>
            )}
        </div>
    )
}
