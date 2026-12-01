'use client';

import { Check } from 'lucide-react';
import Accordion from '@/components/ui/Accordion';
import { useFilterParams } from '@/lib/useFilterParams';
import ShowImage from '@/common/image/ShowImage';

export default function FabricFilter({ fabrics }) {
  const { getList, toggleInList } = useFilterParams();
  if (!fabrics?.length) return null;

  const selected = getList('fabrics');

  return (
    <Accordion title='پارچه' count={selected.length}>
      <div className='grid grid-cols-2 gap-2'>
        {fabrics.map((f) => {
          const isSelected = selected.includes(String(f.id));
          return (
            <button
              key={f.id}
              type='button'
              onClick={() => toggleInList('fabrics', f.id)}
              className={`relative flex items-center gap-2 rounded-xl border p-2 text-right transition-colors ${
                isSelected
                  ? 'border-primary bg-gray-100'
                  : 'border-gray-200 hover:border-gray-300'
              }`}>
              <span className='w-9 h-9 rounded-lg overflow-hidden relative shrink-0 bg-gray-100'>
                {f.image && (
                  <ShowImage
                    src={f.image}
                    alt={f.title}
                    fill
                    className='object-cover'
                  />
                )}
              </span>
              <span className='min-w-0'>
                <p className='text-xs text-primary truncate'>{f.title}</p>
                {f.price_diff > 0 && (
                  <p className='text-[10px] text-gray-400'>
                    +{f.price_diff.toLocaleString()}
                  </p>
                )}
              </span>
              {isSelected && (
                <span className='absolute top-1.5 left-1.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center'>
                  <Check size={10} className='text-white' strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </Accordion>
  );
}
