import Link from 'next/link';
import { FileDown, RotateCcw, ChevronLeft } from 'lucide-react';
import { DashboardCard } from '../ui/Card';
import { Badge } from '../ui/Badge';
import Button from '../ui/Button';
import { formatDate, formatToman } from '@/lib/utils';

const STATUS_CONFIG = {
  pending: { label: 'در انتظار پرداخت', variant: 'warning' },
  paid: { label: 'پرداخت‌شده', variant: 'secondary' },
  processing: { label: 'در حال آماده‌سازی', variant: 'secondary' },
  packed: { label: 'بسته‌بندی‌شده', variant: 'default' },
  shipped: { label: 'ارسال‌شده', variant: 'default' },
  delivered: { label: 'تحویل داده‌شده', variant: 'success' },
  cancelled: { label: 'لغوشده', variant: 'danger' },
};

export function OrderCard({ order }) {
  const status = STATUS_CONFIG[order.order_status];

  return (
    <DashboardCard className='transition-shadow hover:shadow-[0_4px_28px_-6px_rgba(30,36,104,0.12)]'>
      <div className='flex flex-wrap items-start justify-between gap-3'>
        <div>
          <div className='flex items-center gap-2'>
            <p className='text-sm font-semibold text-primary'>
              سفارش #{order.code}
            </p>
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>
          <p className='mt-1 text-xs text-gray-400'>
            {formatDate(order.created_at)} · {order.items.length} کالا ·{' '}
            {order.paymentMethod}
          </p>
          {order.tracking_code && (
            <p className='mt-1 text-xs text-gray-400'>
              کد رهگیری: {order.tracking_code}
            </p>
          )}
        </div>
        <p className='text-base font-bold text-primary'>
          {formatToman(order.total_price)}
        </p>
      </div>

      <div className='mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4'>
        <div className='flex items-center gap-2'>
          <Button variant='outline' className='h-9 gap-1.5 px-3 text-xs'>
            <FileDown className='h-3.5 w-3.5' />
            دانلود فاکتور
          </Button>
          <Button variant='outline' className='h-9 gap-1.5 px-3 text-xs'>
            <RotateCcw className='h-3.5 w-3.5' />
            سفارش مجدد
          </Button>
        </div>
        <Link href={`/dashboard/orders/${order.id}`}>
          <Button variant='primary' className='h-9 gap-1 px-3 text-xs'>
            مشاهده جزئیات
            <ChevronLeft className='h-3.5 w-3.5' />
          </Button>
        </Link>
      </div>
    </DashboardCard>
  );
}
