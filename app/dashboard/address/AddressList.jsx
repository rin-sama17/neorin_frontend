import AddressCard from './AddressCard';
import Link from 'next/link';
const AddressList = ({ addresses }) => {
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-text-primary'>
            آدرس‌های من
          </h1>
          <p className='text-sm text-text-secondary mt-1'>
            آدرس‌های تحویل سفارش خود را مدیریت کنید
          </p>
        </div>

        <Link
          href='/dashboard/address/create'
          className='btn-primary px-5 h-10 rounded-xl text-sm inline-flex items-center'>
          + افزودن آدرس جدید
        </Link>
      </div>

      {addresses?.length ? (
        <div className='grid sm:grid-cols-2 gap-4'>
          {addresses.map((address) => (
            <AddressCard key={address.id} address={address} />
          ))}
        </div>
      ) : (
        <div className='neu-inset rounded-2xl p-10 text-center text-sm text-text-secondary'>
          هنوز آدرسی ثبت نکرده‌اید
        </div>
      )}
    </div>
  );
};

export default AddressList;
