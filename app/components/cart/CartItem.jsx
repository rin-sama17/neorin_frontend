'use client'

import ShowImage from '@/common/image/ShowImage'
import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { ConfigurationList } from './ConfigurationList'
import { mapCartItemConfiguration } from '@/lib/cart-mappers'
import { useCartContext } from '@/context/CartContext'
import { formatToman } from '@/lib/utils'
import UiQuantitySelector from '../ui/UiQuantitySelector'

export function CartItem({ item }) {
    const configuration = mapCartItemConfiguration(item)
    const { removeItem, updateQty, loading } = useCartContext()

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
            className="flex gap-4 p-5 border-b border-slate-100 last:border-0 transition-opacity"
            style={{ opacity: loading ? 0.6 : 1 }}>
            {item.product?.image?.currentImage && (
                <ShowImage
                    src={item.product.image.currentImage}
                    alt={item.product?.title || 'product'}
                    width={96}
                    height={96}
                    className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl object-cover bg-slate-100"
                />
            )}

            <div className="flex-1 min-w-0 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-text-primary line-clamp-1">
                            {item.item_type === 'custom_product'
                                ? 'سفارش اختصاصی'
                                : item.product?.title}
                        </h3>
                        {item.size?.name && (
                            <p className="text-xs text-text-secondary mt-0.5">
                                سایز: {item.size.name}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={() => removeItem(item.id)}
                        disabled={loading}
                        className="shrink-0 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        aria-label="حذف از سبد">
                        <Trash2 size={16} />
                    </button>
                </div>

                <ConfigurationList configuration={configuration} />

                <div className="flex items-center justify-between mt-auto pt-1">
                    <span className="text-sm font-bold text-primary">
                        {formatToman(item.unit_price)}
                    </span>
                    <UiQuantitySelector item={item} removeItem={removeItem} />
                </div>
            </div>
        </motion.div>
    )
}
