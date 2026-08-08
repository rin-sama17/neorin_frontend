'use client'

import { cn } from '@/lib/utils'

export function Checkbox({ label, checked, onChange, disabled, className }) {
    return (
        <label
            className={cn(
                'inline-flex items-center gap-2.5 cursor-pointer select-none',
                disabled && 'opacity-50 cursor-not-allowed',
                className,
            )}
        >
            <span className="relative flex items-center justify-center">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    disabled={disabled}
                    className="sr-only peer"
                />
                <span className="w-5 h-5 rounded-md border-2 border-slate-300 peer-checked:border-primary peer-checked:bg-primary transition-all duration-200 flex items-center justify-center">
                    {checked && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    )}
                </span>
            </span>
            {label && <span className="text-sm text-text-primary">{label}</span>}
        </label>
    )
}

export default Checkbox

export function RadioGroup({ options, value, onChange, className }) {
    return (
        <div className={cn('space-y-2', className)}>
            {options.map(option => (
                <label
                    key={option.value}
                    className="flex items-center gap-2.5 cursor-pointer select-none"
                >
                    <span className="relative flex items-center justify-center">
                        <input
                            type="radio"
                            name={option.name}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            className="sr-only peer"
                        />
                        <span className="w-5 h-5 rounded-full border-2 border-slate-300 peer-checked:border-primary transition-all duration-200 flex items-center justify-center">
                            {value === option.value && (
                                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                            )}
                        </span>
                    </span>
                    <span className="text-sm text-text-primary">{option.label}</span>
                </label>
            ))}
        </div>
    )
}
