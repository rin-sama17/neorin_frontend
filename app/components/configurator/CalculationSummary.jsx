'use client';
import { useEffect } from 'react';
import { useConfigurator } from './ConfiguratorProvider';
import { useCartMutations } from '@/hooks/shop';

export function CalculationSummary() {
  const { product, selections, quantities, calculation, setCalculation } =
    useConfigurator();
  const { addToCart } = useCartMutations();

  useEffect(() => {
    if (!product) return;
  }, [selections, quantities, product]);

  if (!product) return null;

  const handleAddToCart = async () => {
    await addToCart({
      item_type: 'custom_product',
      product_id: product.id,
      configuration: selections,
      quantities,
    });
  };

  return (
    <div className='card space-y-4 sticky top-24'>
      <h3 className='font-semibold text-text-primary'>خلاصه سفارش</h3>

      <div className='space-y-2 text-sm'>
        {(product.items || []).map((item, idx) => (
          <div key={item.id} className='flex justify-between py-1'>
            <span className='text-text-secondary'>{item.name}</span>
            <span className='text-text-primary font-medium'>
              {quantities[item.id] || 1} عدد
            </span>
          </div>
        ))}
      </div>

      {calculation && (
        <>
          <div className='border-t border-slate-100 pt-3 space-y-1'>
            {calculation.breakdown?.map((item, idx) => (
              <div key={idx} className='flex justify-between text-sm'>
                <span className='text-text-secondary'>{item.label}</span>
                <span className='text-text-primary'>
                  {Number(item.amount).toLocaleString()} تومان
                </span>
              </div>
            ))}
          </div>
          <div className='border-t border-slate-100 pt-3 flex justify-between'>
            <span className='font-semibold text-text-primary'>جمع کل</span>
            <span className='font-bold text-primary text-lg'>
              {Number(
                calculation.total || calculation.price || 0,
              ).toLocaleString()}{' '}
              تومان
            </span>
          </div>
        </>
      )}

      <button onClick={handleAddToCart} className='btn btn-primary w-full'>
        افزودن به سبد خرید
      </button>
    </div>
  );
}
