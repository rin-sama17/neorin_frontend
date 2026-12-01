export const dynamic = 'force-dynamic';
import { getFiltredProducts, getFilters } from '@/services/api';
import { getWishlistIds } from '@/services';
import FilterSidebar from './components/FilterSidebar';
import ProductsHeader from './components/ProductsHeader';
import ActiveFilters from './components/ActiveFilters';
import ProductGrid from './components/ProductGrid';
import Pagination from './components/Pagination';

export const metadata = {
  title: 'محصولات |خوابینه',
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;

  const [data, filters, wishlistIds] = await Promise.all([
    getFiltredProducts(params),
    getFilters(),
    getWishlistIds().catch(() => []), // guest users can still browse
  ]);
  const activeCategoryId = params.categories?.split(',')[0];
  const activeCategory = filters.categories.find(
    (c) => String(c.id) === activeCategoryId,
  );

  return (
    <div dir='rtl' className='max-w-[1440px] mx-auto px-4 md:px-8 py-6'>
      <div className='grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6'>
        <aside className='hidden lg:block h-fit sticky top-6'>
          <FilterSidebar filters={filters} />
        </aside>

        <section>
          <ProductsHeader
            total={data.total}
            categoryName={activeCategory?.name}
            filters={filters}
          />

          <ActiveFilters filters={filters} />

          <ProductGrid
            products={data.data}
            wishlistIds={wishlistIds}
            view={params.view}
            query={params.search}
          />

          <Pagination current={data.current_page} last={data.last_page} />
        </section>
      </div>
    </div>
  );
}
