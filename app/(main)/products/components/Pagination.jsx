'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function Pagination({ current, last }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (last <= 1) return null;

  function goTo(page) {
    const params = new URLSearchParams(searchParams);
    params.set('page', page);
    router.push(`${pathname}?${params.toString()}`);
  }

  const pages = Array.from({ length: last }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === last || Math.abs(p - current) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-1.5 mt-10">
      <button
        type="button"
        disabled={current <= 1}
        onClick={() => goTo(current - 1)}
        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center disabled:opacity-30 hover:border-primary transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i > 0 && pages[i - 1] !== p - 1 && <span className="text-gray-300 px-1">…</span>}
          <button
            type="button"
            onClick={() => goTo(p)}
            className={`w-9 h-9 rounded-full text-sm flex items-center justify-center transition-colors ${
              p === current ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            {p}
          </button>
        </span>
      ))}

      <button
        type="button"
        disabled={current >= last}
        onClick={() => goTo(current + 1)}
        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center disabled:opacity-30 hover:border-primary transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
    </div>
  );
}
