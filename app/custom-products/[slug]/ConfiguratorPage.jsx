'use client';

import { useCustomProduct } from '@/hooks/shop';
import {
  ConfiguratorProvider,
  StepIndicator,
  ItemRenderer,
  CalculationSummary,
  RuleEngine,
} from '@/components/configurator';
import { ChevronRight, ChevronLeft, ShoppingCart } from 'lucide-react';
import { useConfigurator } from '@/components/configurator';

function ConfiguratorInner({ slug }) {
  const { isLoading } = useCustomProduct(slug);
  const { currentItemIndex, navigate, product: ctxProduct } = useConfigurator();

  if (isLoading) return <div className='animate-pulse p-8'>...</div>;
  if (!ctxProduct)
    return (
      <div className='text-center py-24 text-text-secondary'>
        محصول یافت نشد
      </div>
    );

  const items = ctxProduct.items || [];
  const currentItem = items[currentItemIndex];
  const isLast = currentItemIndex === items.length - 1;
  const isFirst = currentItemIndex === 0;

  return (
    <div className='grid lg:grid-cols-[1fr_320px] gap-6'>
      <div className='bg-white rounded-2xl shadow-card p-5 md:p-6'>
        <StepIndicator />
        {currentItem && (
          <ItemRenderer item={currentItem} itemIndex={currentItemIndex} />
        )}

        <div className='flex items-center justify-between mt-8 pt-4 border-t border-slate-100'>
          <button
            onClick={() => navigate('prev')}
            disabled={isFirst}
            className='btn btn-outline'>
            <ChevronRight size={16} />
            قبلی
          </button>
          {!isLast ? (
            <button
              onClick={() => navigate('next')}
              className='btn btn-primary'>
              بعدی
              <ChevronLeft size={16} />
            </button>
          ) : (
            <button className='btn btn-primary'>
              <ShoppingCart size={16} />
              افزودن به سبد خرید
            </button>
          )}
        </div>
      </div>

      <CalculationSummary />
    </div>
  );
}

export default function ConfiguratorPage({ product }) {
  return (
    <ConfiguratorProvider product={product}>
      <RuleEngine rules={product.rules || []}>
        <ConfiguratorInner slug={product.slug} />
      </RuleEngine>
    </ConfiguratorProvider>
  );
}
