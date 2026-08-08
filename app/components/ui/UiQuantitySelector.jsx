'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from './Button';
import { useCartMutations } from '@/hooks/useCartMutations';

export default function UiQuantitySelector({ item, className, removeItem }) {
  const { quantity, canIncrease, loading, increase, decrease } =
    useCartMutations({ item: item, product: item.product });
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl border border-gray-200 bg-white',
        className,
      )}>
      {quantity <= 1 ? (
        <Button
          size='icon'
          variant='danger'
          aria-label='حذف از سبد خرید'
          disabled={loading}
          onClick={() => removeItem(item.id)}>
          <Trash2 className='h-4 w-4' />
        </Button>
      ) : (
        <button
          type='button'
          aria-label='کاهش تعداد'
          disabled={loading}
          onClick={decrease}
          className='flex h-9 w-9 items-center justify-center text-gray-400 transition-colors hover:text-primary disabled:opacity-30'>
          <Minus className='h-3.5 w-3.5' />
        </button>
      )}
      <span className='w-8 text-center text-sm font-medium text-primary tabular-nums'>
        {quantity}
      </span>
      <button
        type='button'
        aria-label='افزایش تعداد'
        disabled={loading || !canIncrease}
        onClick={increase}
        className='flex h-9 w-9 items-center justify-center text-gray-400 transition-colors hover:text-primary disabled:opacity-30'>
        <Plus className='h-3.5 w-3.5' />
      </button>
    </div>
  );
}
