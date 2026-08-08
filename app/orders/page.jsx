'use client';
import { useOrders } from '@/hooks/shop';
import { OrderCard } from '@/components/orders/OrderCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Package } from 'lucide-react';

const OrdersPage = () => {
  const { data: orders = [], isLoading } = useOrders();

  if (isLoading)
    return <div className='container py-24 animate-pulse'>...</div>;

  if (orders.length === 0) {
    return (
      <div className='container py-8'>
        <EmptyState
          icon={<Package className='h-7 w-7' />}
          title='هنوز سفارشی ثبت نکرده‌اید'
          description='محصولات مورد علاقه‌تان را انتخاب کنید و اولین سفارش خود را ثبت کنید.'
          actionLabel='مشاهده محصولات'
          actionHref='/products'
          className='py-24'
        />
      </div>
    );
  }

  return (
    <div className='container py-8'>
      <h1 className='text-xl font-bold text-text-primary mb-6'>سفارش‌های من</h1>
      <div className='flex flex-col gap-3'>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
