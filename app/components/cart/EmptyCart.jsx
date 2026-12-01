import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

const EmptyCart = () => {
  return (
    <div className='card flex flex-col items-center justify-center py-20 text-center'>
      <span className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-primary'>
        <ShoppingBag size={22} strokeWidth={1.5} />
      </span>
      <h3 className='text-base font-semibold text-text-primary'>
        سبد خرید شما خالی است
      </h3>
      <p className='mt-1.5 max-w-xs text-sm text-text-secondary'>
        محصولی به سبد خرید خود اضافه نکرده‌اید.
      </p>
      <Link href='/products' className='btn btn-primary mt-6 px-6'>
        مشاهده محصولات
      </Link>
    </div>
  );
};

export default EmptyCart;
