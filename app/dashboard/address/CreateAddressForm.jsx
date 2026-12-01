'use client';

import { Formik, Form } from 'formik';
import AddressFormFields from './AddressFormFields';
import { useAddressRequest } from '@/hooks/useAddressRequest';
import { useRouter } from 'next/navigation';

const initialValues = {
  state_id: '',
  city_id: '',
  address: '',
  plaque: '',
  unit: '',
  postal_code: '',
  title: '',
  is_default: false,
};

const CreateAddressForm = ({ cities }) => {
  const { createAddress } = useAddressRequest();
  const router = useRouter();

  const handleSubmit = async (values, { setErrors, setSubmitting }) => {
    await createAddress({ setErrors, ...values });
    setSubmitting(false);
    router.back();
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form className='space-y-6'>
          <AddressFormFields cities={cities} />

          <div className='flex justify-end gap-2 pt-4 border-t border-slate-100'>
            <button
              type='button'
              onClick={() => router.back()}
              className='px-5 h-10 rounded-xl border border-slate-200 text-sm text-text-secondary hover:bg-slate-50 transition-colors'>
              انصراف
            </button>
            <button
              type='submit'
              disabled={isSubmitting}
              className='btn-primary px-6 h-10 rounded-xl text-sm disabled:opacity-60 disabled:cursor-not-allowed'>
              {isSubmitting ? 'در حال ثبت...' : 'ثبت آدرس'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CreateAddressForm;
