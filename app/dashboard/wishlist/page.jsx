export const dynamic = 'force-dynamic';
import { getWishlist } from '@/services';
import Whishlist from '../components/Whishlist';

export default async function OrderPage() {
  const wishlist = await getWishlist();

  return <Whishlist products={wishlist.data} />;
}
