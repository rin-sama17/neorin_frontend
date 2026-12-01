export const dynamic = 'force-dynamic';
import ProductGrid from '@/(main)/products/components/ProductGrid';
import { getHistory, getWishlistIds } from '@/services';

const page = async () => {
  const [data, wishlistIds] = await Promise.all([
    getHistory(),
    getWishlistIds().catch(() => []),
  ]);
  return <ProductGrid products={data.data} wishlistIds={wishlistIds} />;
};

export default page;
