'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const RouteModal = ({ title, children }) => {
  const router = useRouter();
  const close = () => router.back();

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={close}
        className='fixed inset-0 z-40 bg-black/50'
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className='fixed inset-0 z-50 flex items-center justify-center p-4'>
        <div
          onClick={(e) => e.stopPropagation()}
          className='bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto'>
          <div className='flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white'>
            <h2 className='text-base font-semibold text-text-primary'>
              {title}
            </h2>
            <button
              type='button'
              onClick={close}
              className='w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-text-secondary transition-colors'>
              ×
            </button>
          </div>
          <div className='p-6'>{children}</div>
        </div>
      </motion.div>
    </>
  );
};

export default RouteModal;
