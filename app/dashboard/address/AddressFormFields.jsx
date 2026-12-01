'use client';

import { useField, useFormikContext } from 'formik';
import Label from '@/common/inputs/Label';
import Input from '@/common/inputs/Input';
import SelectDropdown from '@/common/inputs/Selector';

// Resolves both flat and dot-nested paths against Formik's values object,
// e.g. getByPath(values, 'new_address.city_id') -> values.new_address.city_id
const getByPath = (obj, path) =>
  path
    .split('.')
    .filter(Boolean)
    .reduce((acc, key) => acc?.[key], obj);

const DefaultToggle = () => {
  const [field, , helpers] = useField('is_default');

  return (
    <button
      type='button'
      onClick={() => helpers.setValue(!field.value)}
      className='flex items-center gap-3'>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          field.value ? 'bg-primary' : 'bg-slate-200'
        }`}>
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
            field.value ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </span>
      <span className='text-sm text-text-primary'>
        این آدرس به‌عنوان آدرس پیش‌فرض تنظیم شود
      </span>
    </button>
  );
};

const AddressFormFields = ({ cities = [], prefix = '' }) => {
  const { values } = useFormikContext();

  const city_states = (cityId) => {
    const city = cities?.data?.find((c) => c.id == cityId);
    return city?.states || [];
  };

  const cityId = getByPath(values, `${prefix}city_id`);
  const states = cityId ? city_states(cityId) : [];

  return (
    <div className='space-y-5'>
      <div className='grid sm:grid-cols-2 gap-4'>
        <SelectDropdown
          name={`${prefix}city_id`}
          label='استان'
          placeholder={'استان را انتخاب کنید'}
          options={cities.data ?? []}
        />
        {cityId && states.length > 0 && (
          <SelectDropdown
            name={`${prefix}state_id`}
            label='محله'
            placeholder={
              !cityId ? 'ابتدا استان را انتخاب کنید' : 'محله را انتخاب کنید'
            }
            options={states}
          />
        )}
      </div>

      <div>
        <Label>عنوان آدرس (اختیاری)</Label>
        <Input name={`${prefix}title`} placeholder='مثلاً منزل، محل کار' />
      </div>

      <div>
        <Label>آدرس</Label>
        <Input
          as='textarea'
          rows={3}
          name={`${prefix}address`}
          placeholder='خیابان، کوچه، ...'
        />
      </div>

      <div className='grid sm:grid-cols-3 gap-4'>
        <div>
          <Label>پلاک</Label>
          <Input name={`${prefix}plaque`} />
        </div>

        <div>
          <Label>واحد (اختیاری)</Label>
          <Input name={`${prefix}unit`} />
        </div>

        <div>
          <Label>کد پستی</Label>
          <Input
            name={`${prefix}postal_code`}
            maxLength={10}
            dir='ltr'
            className='ltr:text-left'
          />
        </div>
      </div>

      <DefaultToggle />
    </div>
  );
};

export default AddressFormFields;
