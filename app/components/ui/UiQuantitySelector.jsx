'use client';

import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartContext } from '@/context/CartContext';

export default function UiQuantitySelector({ item, className }) {
  const { updateQty, removeItem } = useCartContext();
  const [pending, setPending] = useState(false);

  const quantity = item.quantity;

  const run = async (action) => {
    setPending(true);
    try {
      await action();
    } finally {
      setPending(false);
    }
  };

  const decrease = () =>
    run(() =>
      quantity <= 1 ? removeItem(item.id) : updateQty(item.id, quantity - 1),
    );

  const increase = () => run(() => updateQty(item.id, quantity + 1));

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl border border-slate-200 bg-white',
        pending && 'opacity-60',
        className,
      )}>
      {quantity <= 1 ? (
        <button
          type='button'
          aria-label='حذف از سبد خرید'
          disabled={pending}
          onClick={decrease}
          className='flex h-9 w-9 items-center justify-center text-red-400 transition-colors hover:text-red-500 disabled:opacity-40'>
          <Trash2 className='h-3.5 w-3.5' />
        </button>
      ) : (
        <button
          type='button'
          aria-label='کاهش تعداد'
          disabled={pending}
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
        disabled={pending}
        onClick={increase}
        className='flex h-9 w-9 items-center justify-center text-gray-400 transition-colors hover:text-primary disabled:opacity-30'>
        <Plus className='h-3.5 w-3.5' />
      </button>
    </div>
  );
}
