import Link from 'next/link';
import { formatToman } from '@/lib/utils';
import { ShieldCheck, Truck } from 'lucide-react';

const CartSummary = ({ cart }) => {
  console.log(cart);
  const { subtotal, total, count } = cart;

  return (
    <div className='card space-y-4 sticky top-24'>
      <h3 className='font-semibold text-text-primary'>خلاصه سبد خرید</h3>

      <div className='space-y-2 text-sm'>
        <div className='flex justify-between py-1'>
          <span className='text-text-secondary'>تعداد کالا</span>
          <span className='text-text-primary font-medium'>{count} عدد</span>
        </div>
        <div className='flex justify-between py-1'>
          <span className='text-text-secondary'>جمع جزء</span>
          <span className='text-text-primary font-medium'>
            {formatToman(subtotal)}
          </span>
        </div>
      </div>

      <div className='border-t border-slate-100 pt-3 flex justify-between'>
        <span className='font-semibold text-text-primary'>
          مبلغ قابل پرداخت
        </span>
        <span className='font-bold text-primary text-lg'>
          {formatToman(total)}
        </span>
      </div>

      <div className='space-y-2.5 border-t border-gray-100 pt-4 text-xs text-gray-400'>
        <div className='flex items-center gap-2'>
          <Truck className='h-4 w-4 text-primary/60' />
          <span>تحویل تخمینی: ۳ تا ۵ روز کاری</span>
        </div>
        <div className='flex items-center gap-2'>
          <ShieldCheck className='h-4 w-4 text-primary/60' />
          <span>پرداخت امن و ضمانت اصالت کالا</span>
        </div>
      </div>
      <Link
        href='/checkout'
        className='btn btn-primary w-full text-center block'>
        ادامه فرآیند خرید
      </Link>
    </div>
  );
};

export default CartSummary;
