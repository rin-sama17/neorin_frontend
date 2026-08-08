'use client';

import InputError from '@/common/inputs/InputError';

const ImageUploader = ({ value, name, setFieldValue, isLink }) => {
  return (
    <div className='w-full'>
      <div className='relative h-56 rounded-2xl group overflow-hidden border border-slate-200 transition-all hover:border-slate-300'>
        {value ? (
          <>
            <div
              className='absolute inset-0 bg-center bg-cover'
              style={{
                backgroundImage: `url(${
                  value instanceof File
                    ? URL.createObjectURL(value)
                    : isLink
                      ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/${value}`
                      : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${value?.currentImage}`
                })`,
              }}
            />
            <button
              type='button'
              className='absolute z-10 inset-0 bg-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-red-600'
              onClick={() => {
                setFieldValue(name, '');
                const input = document.getElementById(name);
                if (input) input.value = '';
              }}>
              <svg
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'>
                <polyline points='3 6 5 6 21 6' />
                <path d='M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2' />
              </svg>
              حذف تصویر
            </button>
          </>
        ) : (
          <label
            htmlFor={name}
            className='h-full w-full flex flex-col items-center justify-center cursor-pointer bg-slate-50 hover:bg-slate-100 transition'>
            <svg
              className='w-10 h-10 text-slate-300 mb-3'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'>
              <rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
              <circle cx='8.5' cy='8.5' r='1.5' />
              <polyline points='21 15 16 10 5 21' />
            </svg>
            <span className='text-sm text-slate-500'>انتخاب تصویر</span>
            <span className='text-xs text-slate-400 mt-1'>JPG, PNG, WEBP</span>
          </label>
        )}
        <input
          hidden
          id={name}
          name={name}
          type='file'
          accept='image/*'
          onChange={(event) =>
            setFieldValue(name, event.currentTarget.files?.[0])
          }
        />
      </div>
      <InputError name={name} />
    </div>
  );
};

export default ImageUploader;
