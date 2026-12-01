'use client';
import { useOrder } from '@/hooks/shop';
import ShowImage from '@/common/image/ShowImage';
import { formatToman } from '@/lib/utils';
import { MapPin, CreditCard } from 'lucide-react';
import React from 'react';

const OrderDetailPage = ({ params }) => {
  const { id } = React.use(params);
  const { data: order, isLoading } = useOrder(id);

  if (isLoading)
    return <div className='container py-24 animate-pulse'>...</div>;
  if (!order)
    return (
      <div className='container py-24 text-center text-text-secondary'>
        سفارش یافت نشد
      </div>
    );

  return (
    <div className='container py-8 flex flex-col gap-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-xl font-bold text-text-primary'>
          سفارش #{order.id}
        </h1>
        <span className='text-xs text-text-secondary'>{order.created_at}</span>
      </div>

      <div className='bg-white border border-slate-100 rounded-2xl p-5 flex flex-col gap-4'>
        <h2 className='font-semibold text-text-primary text-sm'>کالاها</h2>
        {order.items?.map((item) => (
          <div
            key={item.id}
            className='flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0'>
            {item.snapshot?.image && (
              <ShowImage
                src={item.snapshot.image.currentImage}
                width={64}
                height={64}
                className='w-16 h-16 rounded-xl object-cover shrink-0'
              />
            )}
            <div className='flex-1 flex flex-col gap-1'>
              <p className='text-sm font-medium text-text-primary'>
                {item.snapshot?.title ?? 'سفارش اختصاصی'}
              </p>
              {item.snapshot?.fabric && (
                <p className='text-xs text-text-secondary'>
                  پارچه: {item.snapshot.fabric.title}
                </p>
              )}
              {item.snapshot?.color && (
                <p className='text-xs text-text-secondary'>
                  رنگ: {item.snapshot.color.name}
                </p>
              )}
              {item.snapshot?.size && (
                <p className='text-xs text-text-secondary'>
                  سایز: {item.snapshot.size.name} — {item.snapshot.size.width}×
                  {item.snapshot.size.height}
                </p>
              )}
              <div className='flex justify-between mt-1'>
                <span className='text-xs text-text-secondary'>
                  ×{item.quantity}
                </span>
                <span className='text-sm font-medium text-text-primary'>
                  {Number(item.total_price).toLocaleString()} تومان
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='bg-white border border-slate-100 rounded-2xl p-5 flex flex-col gap-2'>
        <div className='flex items-center gap-2 mb-1'>
          <MapPin size={16} className='text-primary' />
          <h2 className='font-semibold text-text-primary text-sm'>
            آدرس تحویل
          </h2>
        </div>
        <p className='text-sm text-text-primary'>
          {order.shipping_address?.full_name}
        </p>
        <p className='text-sm text-text-secondary'>
          {order.shipping_address?.phone}
        </p>
        <p className='text-sm text-text-secondary'>
          {order.shipping_address?.province} — {order.shipping_address?.city}
        </p>
        <p className='text-sm text-text-secondary'>
          {order.shipping_address?.address_line}
        </p>
        <p className='text-xs text-text-secondary'>
          کد پستی: {order.shipping_address?.postal_code}
        </p>
      </div>

      <div className='bg-white border border-slate-100 rounded-2xl p-5 flex flex-col gap-3'>
        <div className='flex items-center gap-2 mb-1'>
          <CreditCard size={16} className='text-primary' />
          <h2 className='font-semibold text-text-primary text-sm'>
            جزئیات مالی
          </h2>
        </div>
        {[
          { label: 'جمع کالاها', value: order.subtotal },
          { label: 'هزینه ارسال', value: order.shipping_price },
          { label: 'تخفیف', value: order.discount, negative: true },
        ].map((row) => (
          <div
            key={row.label}
            className='flex justify-between text-sm text-text-secondary'>
            <span>{row.label}</span>
            <span
              className={
                row.negative && row.value > 0
                  ? 'text-green-600'
                  : 'text-text-primary'
              }>
              {row.negative && row.value > 0 ? '− ' : ''}
              {Number(row.value).toLocaleString()} تومان
            </span>
          </div>
        ))}
        <div className='flex justify-between font-semibold text-text-primary pt-3 border-t border-slate-100'>
          <span>مبلغ کل</span>
          <span className='text-primary font-bold'>
            {formatToman(order.total_price)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
