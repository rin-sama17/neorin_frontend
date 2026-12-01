// CreateSizeForm.jsx
'use client';
import { Form, Formik } from 'formik';
import Label from '@/common/inputs/Label';
import Input from '@/common/inputs/Input';
import Link from 'next/link';
import { useSizeRequest } from '@/admin/hooks/useSizeRequest';
import { convertToForm } from '@/utility';
import ImageUploader from '@/common/image/ImageUploader';
import SelectDropdown from '@/common/inputs/Selector';
import PriceInput from '@/common/inputs/PriceInput';

const CreateSizeForm = ({ products, productId }) => {
  const { createSize } = useSizeRequest();

  return (
    <Formik
      initialValues={{
        name: '',
        width: '',
        height: '',
        product_id: productId ? Number(productId) : '',
        price: '',
        stock: '',
        image: '',
      }}
      onSubmit={async (values, { setErrors }) => {
        createSize({
          data: convertToForm(values),
          setErrors,
          productId,
        });
      }}>
      {({ values, setFieldValue }) => (
        <Form className='bg-white rounded-xl p-6'>
          <div className='mb-6'>
            <h2 className='text-lg font-semibold'>ساخت سایز جدید</h2>
          </div>

          <div className='container mb-6'>
            <ImageUploader
              value={values.image}
              name='image'
              setFieldValue={setFieldValue}
            />
          </div>

          <div className='grid lg:grid-cols-3 gap-4'>
            <div>
              <Label>نام</Label>
              <Input name='name' placeholder='مثال: دونفره' />
            </div>

            <div>
              <Label>عرض</Label>
              <Input
                name='width'
                type='number'
                placeholder='مثال: 200 (سانتی متر)'
              />
            </div>

            <div>
              <Label>ارتفاع</Label>
              <Input
                name='height'
                type='number'
                placeholder='مثال: 220 (سانتی متر)'
              />
            </div>

            <PriceInput />
            <div>
              <Label>موجودی</Label>
              <Input name='stock' type='number' placeholder='مثال: ۱۰' />
            </div>

            <SelectDropdown
              label='محصول'
              name='product_id'
              options={products?.data || []}
              placeholder='انتخاب محصول'
            />

            <div className='mt-6 border-t pt-4 flex justify-end gap-2 col-span-3'>
              <Link
                href='/admin/size'
                className='px-4 h-9 border rounded-md flex items-center'>
                انصراف
              </Link>
              <button
                type='submit'
                className='px-4 h-9 rounded-md bg-primary text-white'>
                ذخیره
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CreateSizeForm;
