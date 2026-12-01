'use client';

import { Formik, Form } from 'formik';
import AddressFormFields from './AddressFormFields';
import { useAddressRequest } from '@/hooks/useAddressRequest';

const UpdateAddressForm = ({ address, cities }) => {
  const { updateAddress } = useAddressRequest();

  const initialValues = {
    state_id: address.state_id ?? address.state?.id ?? '',
    city_id: address.city_id ?? address.city?.id ?? '',
    address: address.address ?? '',
    plaque: address.plaque ?? '',
    unit: address.unit ?? '',
    postal_code: address.postal_code ?? '',
    title: address.title ?? '',
    is_default: Boolean(address.is_default),
  };

  const handleSubmit = async (values, { setErrors, setSubmitting }) => {
    await updateAddress({ setErrors, addressId: address.id, ...values });
    setSubmitting(false);
    onSuccess?.();
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form className='space-y-6'>
          <AddressFormFields cities={cities} />

          <div className='flex justify-end gap-2 pt-4 border-t border-slate-100'>
            {onCancel && (
              <button
                type='button'
                onClick={onCancel}
                className='px-5 h-10 rounded-xl border border-slate-200 text-sm text-text-secondary hover:bg-slate-50 transition-colors'>
                انصراف
              </button>
            )}
            <button
              type='submit'
              disabled={isSubmitting}
              className='btn-primary px-6 h-10 rounded-xl text-sm disabled:opacity-60 disabled:cursor-not-allowed'>
              {isSubmitting ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateAddressForm;
