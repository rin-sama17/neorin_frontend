import { FastField } from 'formik';
import React from 'react';
import InputError from './InputError';

const persianToEnglish = (value = '') => {
  return value
    .replace(/[۰-۹]/g, (char) => String(char.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (char) => String(char.charCodeAt(0) - 1632));
};

const PhoneInput = ({ disabled = false, className = '', ...props }) => {
  return (
    <>
      <FastField name={props.name}>
        {({ field }) => {
          const handleChange = (e) => {
            let value = persianToEnglish(e.target.value);

            // فقط اعداد
            value = value.replace(/\D/g, '');

            // حداکثر 10 رقم بعد از 098
            value = value.slice(0, 10);
            field.onChange({
              target: {
                name: field.name,
                value,
              },
            });
          };

          return (
            <div
              className={`
                flex h-[52px] w-full overflow-hidden
                rounded-[14px]
                border border-neutral-200
                bg-white
                transition-all duration-200
                focus-within:border-[#9b7b83]
                focus-within:ring-4
                focus-within:ring-[#9b7b83]/10
                ${disabled ? 'cursor-not-allowed opacity-60' : ''}
                ${className}
              `}>
              {/* Input */}
              <input
                {...field}
                {...props}
                value={field.value || ''}
                onChange={handleChange}
                disabled={disabled}
                inputMode='numeric'
                autoComplete='tel'
                dir='ltr'
                placeholder='9123456789'
                className='
                  min-w-0 flex-1
                  border-0 bg-transparent
                  px-4
                  text-left
                  text-[15px]
                  text-neutral-800
                  outline-none
                  placeholder:text-neutral-300
                  disabled:cursor-not-allowed
                '
              />
              {/* Prefix */}
              <div
                className='
                  flex min-w-[64px]
                  items-center justify-center
                  border-r border-neutral-200
                  bg-primary
                  text-sm font-medium
                  text-white
                  select-none
                '>
                98+
              </div>
            </div>
          );
        }}
      </FastField>

      <InputError name={props.name} />
    </>
  );
};

export default React.memo(PhoneInput);
