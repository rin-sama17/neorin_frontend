'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowUpDown, Check } from 'lucide-react';
import { useFilterParams } from '@/lib/useFilterParams';

const OPTIONS = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'oldest', label: 'قدیمی‌ترین' },
  { value: 'most_viewed', label: 'پربازدیدترین' },
  { value: 'best_selling', label: 'پرفروش‌ترین' },
  { value: 'price_asc', label: 'ارزان‌ترین' },
  { value: 'price_desc', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
];

export default function SortDropdown() {
  const { get, set } = useFilterParams();
  const active = get('sort') || 'newest';
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const activeLabel = OPTIONS.find((o) => o.value === active)?.label;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-sm text-primary border border-gray-200 rounded-full px-4 h-10 hover:border-gray-300"
      >
        <ArrowUpDown size={14} className="text-gray-400" />
        {activeLabel}
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-20">
          {OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => {
                set({ sort: o.value === 'newest' ? null : o.value });
                setOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              {o.label}
              {o.value === active && <Check size={14} className="text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
