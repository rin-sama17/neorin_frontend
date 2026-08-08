'use client';

import Link from 'next/link';
import { useCartContext } from '@/context/CartContext';

const MobileAddToCart = ({
  product,
  selectedSize,
  selectedAttributes,
  slug,
}) => {
  const { cart, loading, addToCart, updateQty, removeItem } = useCartContext();

  const cartItem = cart?.items?.find((i) => i.slug === slug);
  const inCart = Boolean(cartItem);
  const quantity = cartItem?.quantity ?? 0;

  const stock = product.stock ?? 0;
  const canIncrease = quantity < stock;

  const add = () => {
    if (!canIncrease || loading) return;

    if (!inCart) {
      addToCart({
        item_type: 'product',
        product_id: product.id,
        size_id: selectedSize ?? null,
        quantity: 1,
        fabric_ids: [],
        attributes: selectedAttributes ?? [],
      });
      return;
    }

    updateQty(cartItem.id, quantity + 1);
  };

  const decrease = () => {
    if (!cartItem) return;

    if (quantity === 1) {
      removeItem(cartItem.id);
      return;
    }

    updateQty(cartItem.id, quantity - 1);
  };

  const remove = () => {
    if (!cartItem) return;
    removeItem(cartItem.id);
  };

  if (!inCart) {
    return (
      <button
        onClick={add}
        disabled={loading || stock === 0}
        className='flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-medium text-white transition hover:bg-black disabled:bg-slate-300'>
        {loading ? (
          <>
            <i className='fa-solid fa-spinner animate-spin text-xs' />
            <span>در حال افزودن...</span>
          </>
        ) : stock === 0 ? (
          'ناموجود'
        ) : (
          <>
            <i className='fa-solid fa-cart-plus text-xs' />
            <span>افزودن به سبد خرید</span>
          </>
        )}
      </button>
    );
  }
  return (
    <div className='lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-100 px-4 py-3'>
      <div className='flex items-center gap-3'>
        <span className='shrink-0 text-base font-semibold text-slate-900'>
          {Number(displayPrice).toLocaleString()}
          <span className='block text-[11px] font-normal text-slate-400'>
            تومان
          </span>
        </span>
        <div className='flex-1'>
          <div className='rounded-xl border border-slate-200 bg-white p-3'>
            <div className='mb-3 flex items-center justify-between'>
              <Link
                href='/cart'
                className='flex items-center gap-1 text-xs text-slate-500 hover:text-primary transition'>
                <i className='fa-solid fa-cart-shopping text-[11px]' />
                سبد خرید
              </Link>

              <div className='flex items-center gap-2 text-[11px] text-slate-400'>
                <span
                  className={`h-2 w-2 rounded-full ${
                    stock ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                />
                {stock} موجود
              </div>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center rounded-full overflow-hidden border border-slate-200'>
                <button
                  onClick={decrease}
                  disabled={loading}
                  className='flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-100 disabled:opacity-40'>
                  {loading ? (
                    <i className='fa-solid fa-spinner animate-spin text-xs' />
                  ) : quantity === 1 ? (
                    <i className='fa-solid fa-trash text-xs text-red-500' />
                  ) : (
                    <i className='fa-solid fa-minus text-xs' />
                  )}
                </button>

                <span className='flex h-9 px-2 items-center justify-center text-sm font-semibold'>
                  {quantity}
                </span>

                <button
                  onClick={add}
                  disabled={!canIncrease || loading}
                  className='flex h-9 w-9 items-center justify-center text-slate-700 transition hover:bg-slate-100 disabled:opacity-40'>
                  {loading ? (
                    <i className='fa-solid fa-spinner animate-spin text-xs' />
                  ) : (
                    <i className='fa-solid fa-plus text-xs' />
                  )}
                </button>
              </div>

              <button
                onClick={remove}
                disabled={loading}
                title='حذف از سبد'
                className='flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40'>
                <i className='fa-regular fa-trash-can text-sm' />
              </button>
            </div>

            {!canIncrease && (
              <p className='mt-3 text-center text-[11px] text-amber-600'>
                حداکثر موجودی قابل سفارش
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAddToCart;
