import OrdersList from '../components/OrderList';

// Replace with your real service, e.g. lib/dashboard-service.js
async function getOrders({ status, page }) {
  const params = new URLSearchParams();
  if (status && status !== 'all') params.set('status', status);
  if (page > 1) params.set('page', String(page));

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/orders?${params.toString()}`,
    {
      cache: 'no-store',
    },
  );
  if (!res.ok) throw new Error('خطا در دریافت سفارش‌ها');

  // Expected shape: { data: Order[], meta: { current_page, last_page } }
  return res.json();
}

export default async function OrdersPage({ searchParams }) {
  // Next.js 16: searchParams is async, same as params
  const { status = 'all', page = '1' } = await searchParams;
  const currentPage = Number(page) || 1;

  const { data: orders, meta } = await getOrders({ status, page: currentPage });

  return (
    <OrdersList
      orders={orders}
      activeStatus={status}
      currentPage={meta?.current_page ?? currentPage}
      totalPages={meta?.last_page ?? 1}
    />
  );
}
