'use client';
import { Formik, Form } from 'formik';
import TextField from '@/components/forms/TextField';
import TextareaField from '@/components/forms/TextareaField';
import SelectField from '@/components/forms/SelectField';
import FormContainer from '@/components/forms/FormContainer';
import FormSection from '@/components/forms/FormSection';
import FormActions from '@/components/forms/FormActions';
import { useState } from 'react';
import { useOrder } from '@/hooks/useOrder';
import { getCities } from '@/services';

const CheckoutPage = () => {
  const { checkout } = useOrder();
  const [selectedState, setSelectedState] = useState(null);
  const cities = getCities();

  return (
    <Formik
      initialValues={{
        name: '',
        mobile: '',
        state_id: '',
        city_id: '',
        address: '',
        postal_code: '',
        description: '',
      }}
      onSubmit={async (values, { setErrors }) => {
        try {
          await checkout({ data: values, setErrors });
        } catch {}
      }}>
      {({ values, setFieldValue }) => (
        <Form>
          <FormContainer title='تکمیل سفارش'>
            <FormSection title='اطلاعات تحویل'>
              <TextField name='name' label='نام و نام خانوادگی' required />
              <TextField name='mobile' label='شماره موبایل' required />
              {/* <SelectField
                name='state_id'
                label='استان'
                options={states.map((s) => ({ value: s.id, label: s.name }))}
                onChange={(val) => {
                  setFieldValue('state_id', val);
                  setSelectedState(val ? parseInt(val) : null);
                  setFieldValue('city_id', '');
                }}
              /> */}
              <SelectField
                name='city_id'
                label='شهر'
                options={cities.map((c) => ({ value: c.id, label: c.name }))}
              />
              <TextareaField name='address' label='آدرس' rows={3} required />
              <TextField name='postal_code' label='کد پستی' />
            </FormSection>
            <FormActions>
              <button type='submit' className='btn btn-primary'>
                ثبت سفارش
              </button>
            </FormActions>
          </FormContainer>
        </Form>
      )}
    </Formik>
  );
};

export default CheckoutPage;
