'use client';

import { useState } from 'react';
import ShowImage from '@/common/image/ShowImage';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { ConfigurationList } from './ConfigurationList';
import { mapCartItemConfiguration } from '@/lib/cart-mappers';
import { useCartContext } from '@/context/CartContext';
import { formatToman } from '@/lib/utils';
import UiQuantitySelector from '../ui/UiQuantitySelector';

export function CartItem({ item }) {
  const configuration = mapCartItemConfiguration(item);
  const { removeItem } = useCartContext();
  const [removing, setRemoving] = useState(false);

  const title =
    item.item_type === 'custom_product' ? 'سفارش اختصاصی' : item.product?.title;

  const handleRemove = async () => {
    setRemoving(true);
    try {
      await removeItem(item.id);
    } catch {
      setRemoving(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: removing ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
      className='flex gap-4 p-5 border-b border-slate-100 last:border-0'>
      {item.product?.image?.currentImage && (
        <ShowImage
          src={item.product.image.currentImage}
          alt={title || 'product'}
          width={96}
          height={96}
          className='w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl object-cover bg-slate-100'
        />
      )}

      <div className='flex-1 min-w-0 flex flex-col gap-2'>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0'>
            <h3 className='text-sm font-semibold text-text-primary line-clamp-1'>
              {title}
            </h3>
            {item.quantity > 1 && (
              <p className='text-xs text-text-secondary mt-0.5'>
                {formatToman(item.unit_price)} × {item.quantity}
              </p>
            )}
          </div>
          <button
            onClick={handleRemove}
            disabled={removing}
            className='shrink-0 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all disabled:opacity-40'
            aria-label='حذف از سبد'>
            <Trash2 size={16} />
          </button>
        </div>

        <ConfigurationList configuration={configuration} />

        <div className='flex items-center justify-between mt-auto pt-1'>
          <span className='text-sm font-bold text-primary'>
            {formatToman(item.total_price)}
          </span>
          <UiQuantitySelector item={item} />
        </div>
      </div>
    </motion.div>
  );
}
