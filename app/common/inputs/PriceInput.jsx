'use client';

import React from 'react';
import { NumericFormat } from 'react-number-format';

import Label from '@/common/inputs/Label';
import InputError from '@/common/inputs/InputError';
import { useField } from 'formik';

const PriceInput = ({
  name = 'price',
  label = 'قیمت',
  placeholder = '0',
  className = '',
}) => {
  const [field, , helpers] = useField(name);
  return (
    <div className='space-y-1.5'>
      <Label>{label}</Label>

      <div className='relative'>
        <NumericFormat
          thousandSeparator=','
          allowNegative={false}
          customInput='input'
          value={field.value}
          onValueChange={({ value }) => helpers.setValue(value)}
          name={name}
          placeholder={placeholder}
          className={`input pl-16 ${className}`}
        />

        <span className='absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 pointer-events-none'>
          تومان
        </span>
      </div>

      <InputError name={name} />
    </div>
  );
};

export default React.memo(PriceInput);
