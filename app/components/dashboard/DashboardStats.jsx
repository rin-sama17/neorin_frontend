import {
  ShoppingCart,
  Clock,
  CheckCircle2,
  XCircle,
  Package,
} from 'lucide-react';
import { DashboardCard } from '../ui/Card';

const STAT_CONFIG = [
  {
    key: 'cartItemsCount',
    label: 'سبد خرید فعلی',
    icon: ShoppingCart,
    tone: 'text-primary',
  },
  {
    key: 'pendingOrders',
    label: 'سفارش‌های در انتظار',
    icon: Clock,
    tone: 'text-amber-500',
  },
  {
    key: 'completedOrders',
    label: 'سفارش‌های تکمیل‌شده',
    icon: CheckCircle2,
    tone: 'text-emerald-500',
  },
  {
    key: 'cancelledOrders',
    label: 'سفارش‌های لغوشده',
    icon: XCircle,
    tone: 'text-red-500',
  },
];

export function DashboardStats({ stats }) {
  return (
    <div className='grid grid-cols-2 gap-4 lg:grid-cols-5'>
      {STAT_CONFIG.map(({ key, label, icon: Icon, tone }) => (
        <DashboardCard
          key={key}
          className='transition-shadow hover:shadow-[0_4px_28px_-6px_rgba(30,36,104,0.12)]'>
          <div
            className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 ${tone}`}>
            <Icon className='h-[18px] w-[18px]' />
          </div>
          <p className='text-2xl font-bold text-primary tabular-nums'>
            {stats[key]}
          </p>
          <p className='mt-1 text-xs text-gray-400'>{label}</p>
        </DashboardCard>
      ))}
    </div>
  );
}
