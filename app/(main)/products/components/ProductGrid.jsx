import { SearchX } from 'lucide-react';
import ProductCard from './ProductCard';
import { EmptyState } from '@/components/ui/EmptyState';

export default function ProductGrid({
  products,
  wishlistIds = [],
  view = 'grid',
  query = '',
}) {
  console.log(products);
  if (!products.length)
    return (
      <EmptyState
        icon={<SearchX size={22} className='text-gray-400' />}
        title={
          query
            ? `چیزی برای «${query}» پیدا نشد`
            : 'محصولی با این فیلترها پیدا نشد'
        }
        description='فیلترها را کمتر کن یا عبارت دیگری را جستجو کن'
      />
    );

  const cols =
    view === 'list'
      ? 'grid-cols-1'
      : 'grid-cols-2 lg:grid-cols-4 md:grid-cols-3';

  return (
    <div className={`grid ${cols} gap-5`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          liked={wishlistIds.includes(product.id)}
        />
      ))}
    </div>
  );
}
