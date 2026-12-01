export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Wand2, ChevronLeft } from 'lucide-react';
import { getCustomProducts } from '@/services';

const CustomProductsPage = async () => {
  const { data: products = [] } = await getCustomProducts();

  return (
    <section className='container py-8'>
      <div className='mb-8'>
        <div className='flex items-center gap-3 mb-2'>
          <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center'>
            <Wand2 className='h-5 w-5 text-primary' />
          </div>
          <h1 className='text-xl md:text-2xl font-bold text-text-primary'>
            محصولات اختصاصی
          </h1>
        </div>
        <p className='text-sm text-text-secondary max-w-xl'>
          محصول مورد نظر خود را انتخاب کنید، پارچه، رنگ، ابعاد و ویژگی‌های
          دلخواه را مشخص کنید و سفارش اختصاصی خود را ثبت کنید.
        </p>
      </div>

      {products.length === 0 ? (
        <div className='text-center py-24 text-text-secondary'>
          <Wand2 className='h-12 w-12 mx-auto mb-4 text-slate-300' />
          <p>در حال حاضر محصول اختصاصی‌ای موجود نیست</p>
        </div>
      ) : (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/custom-products/${product.slug}`}
              className='group bg-white rounded-2xl shadow-card p-6 hover:shadow-lg transition-all duration-300'>
              <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors'>
                <Wand2 className='h-6 w-6 text-primary' />
              </div>
              <h2 className='text-lg font-bold text-text-primary mb-2'>
                {product.name}
              </h2>
              {product.description && (
                <p className='text-sm text-text-secondary mb-4 line-clamp-2'>
                  {product.description}
                </p>
              )}
              <div className='flex items-center gap-2 text-sm text-text-secondary'>
                <span>{product.items?.length || 0} آیتم قابل سفارش</span>
              </div>
              <div className='mt-4 flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all'>
                شروع سفارش
                <ChevronLeft size={16} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default CustomProductsPage;
