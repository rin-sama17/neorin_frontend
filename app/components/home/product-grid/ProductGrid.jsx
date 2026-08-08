import { getProducts } from '@/services';
import ProductSlider from './ProductSlider';

const ProductGrid = async () => {
  const products = await getProducts();

  if (!products?.data?.length) return null;

  return (
    <section className='container py-6 md:py-10'>
      <div className='flex items-center justify-between mb-6 md:mb-8'>
        <div>
          <h2 className='text-xl md:text-2xl font-bold text-text-primary'>
            محصولات ویژه
          </h2>
          <p className='text-sm text-text-secondary mt-1'>
            محبوب‌ترین محصولات ما
          </p>
        </div>
        <a
          href='/products'
          className='text-sm font-medium text-primary hover:text-primary/80 transition-colors'>
          مشاهده همه
        </a>
      </div>
      <ProductSlider products={products.data} />
    </section>
  );
};

export default ProductGrid;
