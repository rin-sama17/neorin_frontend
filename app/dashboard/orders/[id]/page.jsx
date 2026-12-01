export const dynamic = 'force-dynamic';
import { getOrder } from '@/(main)/services';
import OrderDetail from '@/dashboard/components/OrderDetail';
import { notFound } from 'next/navigation';

export default async function OrderPage({ params }) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) notFound();

  return <OrderDetail order={order} />;
}
