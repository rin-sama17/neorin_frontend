'use client';
import { ShoppingCart } from 'lucide-react';
import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { DashboardCard } from '@/components/ui/Card';
import { OrderCard } from '@/components/orders/OrderCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/(auth)/service/auth';
import { useCartContext } from '@/context/CartContext';

const DashboardHomePage = ({ orders }) => {
  console.log(orders);
  const { user } = useAuth();
  const { count } = useCartContext();
  const recentOrders = orders.slice(0, 5);
  const stats = {
    cartItemsCount: count,
    pendingOrders: orders.filter((o) => o.order_status === 'pending').length,
    completedOrders: orders.filter((o) => o.order_status === 'delivered')
      .length,
    cancelledOrders: orders.filter((o) => o.order_status === 'cancelled')
      .length,
  };

  return (
    <div className='space-y-6'>
      <DashboardStats stats={stats} />

      <div className='grid gap-6 lg:grid-cols-3'>
        <DashboardCard className='lg:col-span-2'>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-base font-semibold text-primary'>
              سفارش‌های اخیر
            </h2>
            <a
              href='/dashboard/orders'
              className='text-xs font-medium text-secondary hover:underline'>
              مشاهده همه
            </a>
          </div>

          {recentOrders.length === 0 ? (
            <EmptyState
              icon={<ShoppingCart className='h-7 w-7' />}
              title='هنوز سفارشی ثبت نکرده‌اید'
              description='محصولات مورد علاقه‌تان را انتخاب کنید و اولین سفارش خود را ثبت کنید.'
              actionLabel='مشاهده محصولات'
              actionHref='/products'
            />
          ) : (
            <div className='space-y-3'>
              {recentOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </DashboardCard>

        <DashboardCard>
          <h2 className='mb-4 text-base font-semibold text-primary'>
            اطلاعات کاربر
          </h2>
          {user ? (
            <div className='space-y-3 text-sm'>
              <div>
                <span className='text-text-secondary'>نام: </span>
                <span className='text-text-primary'>{user.name}</span>
              </div>
              <div>
                <span className='text-text-secondary'>ایمیل: </span>
                <span className='text-text-primary'>{user.email}</span>
              </div>
              <div>
                <span className='text-text-secondary'>موبایل: </span>
                <span className='text-text-primary' dir='ltr'>
                  {user.mobile}
                </span>
              </div>
            </div>
          ) : (
            <p className='text-sm text-text-secondary'>در حال بارگذاری...</p>
          )}
        </DashboardCard>
      </div>
    </div>
  );
};
export default DashboardHomePage;
