'use client'
import { FieldRenderer } from './FieldRenderer'
import { useConfigurator } from './ConfiguratorProvider'

export function ItemRenderer({ item, itemIndex }) {
    const { quantities, setQuantity, visibleItems } = useConfigurator()

    if (visibleItems[itemIndex] === false) return null

    const quantity = quantities[item.id] || 1

    return (
        <div className="card space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-text-primary">{item.name}</h3>
                    {item.description && <p className="text-sm text-text-secondary mt-1">{item.description}</p>}
                </div>
                {item.is_required && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-600">اجباری</span>
                )}
            </div>

            <div className="space-y-4">
                {(item.attributes || []).map(attr => (
                    <FieldRenderer key={attr.id} attribute={attr} itemId={item.id} />
                ))}
            </div>

            {(item.max_qty > 1 || item.min_qty > 1) && (
                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                    <label className="text-sm text-text-secondary">تعداد:</label>
                    <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQuantity(item.id, Math.max(item.min_qty || 1, quantity - 1))}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-sm hover:bg-slate-50">-</button>
                        <span className="w-10 text-center font-medium">{quantity}</span>
                        <button type="button" onClick={() => setQuantity(item.id, Math.min(item.max_qty || 99, quantity + 1))}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-sm hover:bg-slate-50">+</button>
                    </div>
                </div>
            )}
        </div>
    )
}