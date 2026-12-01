'use client';

import { LayoutGrid, List } from 'lucide-react';
import { useFilterParams } from '@/lib/useFilterParams';

export default function GridToggle() {
  const { get, set } = useFilterParams();
  const view = get('view') || 'grid';

  return (
    <div className="hidden md:flex items-center gap-1 border border-gray-200 rounded-full p-1">
      <button
        type="button"
        onClick={() => set({ view: null })}
        className={`w-8 h-8 rounded-full flex items-center justify-center ${
          view === 'grid' ? 'bg-primary text-white' : 'text-gray-400'
        }`}
      >
        <LayoutGrid size={14} />
      </button>
      <button
        type="button"
        onClick={() => set({ view: 'list' })}
        className={`w-8 h-8 rounded-full flex items-center justify-center ${
          view === 'list' ? 'bg-primary text-white' : 'text-gray-400'
        }`}
      >
        <List size={14} />
      </button>
    </div>
  );
}
