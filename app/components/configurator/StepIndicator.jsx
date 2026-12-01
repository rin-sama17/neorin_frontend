'use client'
import { useConfigurator } from './ConfiguratorProvider'

export function StepIndicator() {
    const { product, currentItemIndex, visibleItems } = useConfigurator()
    const items = (product?.items || []).filter((_, i) => visibleItems[i] !== false)

    if (items.length <= 1) return null

    return (
        <div className="flex items-center gap-2 overflow-x-auto py-4">
            {items.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                        idx === currentItemIndex
                            ? 'bg-primary text-white'
                            : idx < currentItemIndex
                            ? 'bg-green-100 text-green-700'
                            : 'bg-slate-100 text-slate-400'
                    }`}>
                        {idx < currentItemIndex ? '✓' : idx + 1}
                    </div>
                    <span className={`text-sm whitespace-nowrap ${idx === currentItemIndex ? 'font-medium text-text-primary' : 'text-text-secondary'}`}>
                        {item.name}
                    </span>
                    {idx < items.length - 1 && <div className="w-6 h-px bg-slate-200" />}
                </div>
            ))}
        </div>
    )
}