import React from 'react';

const loading = () => {
  return (
    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className='bg-white rounded-2xl shadow-card p-6 animate-pulse'>
          <div className='w-12 h-12 rounded-xl bg-slate-200 mb-4' />
          <div className='h-5 w-32 bg-slate-200 rounded mb-2' />
          <div className='h-4 w-full bg-slate-200 rounded mb-4' />
          <div className='h-4 w-24 bg-slate-200 rounded' />
        </div>
      ))}
    </div>
  );
};

export default loading;
