import { cn } from '@/lib/utils'

// ConfigurationChip — one selected value (size, fabric, color, attribute,
// or custom input) rendered as a small pill inside CartItem / OrderItem.
export function ConfigurationChip({ label, value, colorHex, className }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-100/60 px-2.5 py-1 text-xs text-primary',
                className,
            )}>
            {colorHex && (
                <span
                    className="h-2.5 w-2.5 rounded-full ring-1 ring-black/5"
                    style={{ backgroundColor: colorHex }}
                />
            )}
            <span className="text-gray-400">{label}:</span>
            <span className="font-medium">{value}</span>
        </span>
    )
}
