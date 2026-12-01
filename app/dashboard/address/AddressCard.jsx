'use client';

import { useAddressRequest } from '@/hooks/useAddressRequest';

const AddressCard = ({ address, onEdit }) => {
  const { deleteAddress, setDefaultAddress } = useAddressRequest();

  return (
    <div
      className={`neu-raised rounded-2xl p-5 relative ${
        address.is_default ? 'ring-2 ring-primary/40' : ''
      }`}>
      {address.is_default && (
        <span className='absolute -top-2 right-4 bg-primary text-white text-[11px] px-2.5 py-1 rounded-full'>
          آدرس پیش‌فرض
        </span>
      )}

      <div className='space-y-1'>
        {address.title && (
          <p className='text-sm font-semibold text-text-primary'>
            {address.title}
          </p>
        )}
        <p className='text-sm text-text-secondary leading-6'>
          {address.city?.name} ، {address.state?.name} ، {address.address}
        </p>
        <p className='text-xs text-text-secondary'>
          پلاک {address.plaque}
          {address.unit ? ` ، واحد ${address.unit}` : ''}
        </p>
        <p className='text-xs text-text-secondary'>
          کد پستی: {address.postal_code}
        </p>
      </div>

      <div className='flex items-center gap-2 mt-4 pt-4 border-t border-slate-100'>
        <button
          type='button'
          onClick={() => onEdit(address)}
          className='text-xs px-3 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-text-secondary'>
          ویرایش
        </button>

        {!address.is_default && (
          <button
            type='button'
            onClick={() => setDefaultAddress({ id: address.id })}
            className='text-xs px-3 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-text-secondary'>
            انتخاب به‌عنوان پیش‌فرض
          </button>
        )}

        <button
          type='button'
          onClick={() => {
            if (confirm('این آدرس حذف شود؟')) {
              deleteAddress({ id: address.id });
            }
          }}
          className='text-xs px-3 h-8 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-colors mr-auto'>
          حذف
        </button>
      </div>
    </div>
  );
};

export default AddressCard;
