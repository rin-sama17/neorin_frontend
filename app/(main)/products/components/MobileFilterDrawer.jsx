'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { useFilterParams } from '@/lib/useFilterParams';
import FilterSidebar from './FilterSidebar';

export default function MobileFilterDrawer({ filters }) {
  const [open, setOpen] = useState(false);
  const { resetAll } = useFilterParams();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden flex items-center gap-2 text-sm text-primary border border-gray-200 rounded-full px-4 h-10"
      >
        <SlidersHorizontal size={14} className="text-gray-400" />
        فیلترها
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-primary/40 z-40 md:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white rounded-t-3xl max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200 shrink-0">
                <h2 className="text-sm font-semibold text-primary">فیلترها</h2>
                <button type="button" onClick={() => setOpen(false)}>
                  <X size={18} className="text-gray-400" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 flex-1">
                <FilterSidebar filters={filters} />
              </div>

              <div className="flex gap-2 p-4 border-t border-gray-200 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    resetAll();
                    setOpen(false);
                  }}
                  className="flex-1 h-11 rounded-full border border-gray-200 text-sm text-gray-500"
                >
                  حذف فیلترها
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 h-11 rounded-full bg-primary text-white text-sm"
                >
                  اعمال فیلترها
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
