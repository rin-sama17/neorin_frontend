'use client';

import Accordion from '@/components/ui/Accordion';
import Checkbox from '@/components/ui/Checkbox';
import { useFilterParams } from '@/lib/useFilterParams';

const OPTIONS = [
  { key: 'available', label: 'فقط موجود' },
  { key: 'special', label: 'محصولات ویژه' },
  { key: 'has_discount', label: 'دارای تخفیف' },
];

export default function SpecialFilter() {
  const { get, set } = useFilterParams();

  return (
    <Accordion title="فیلترهای ویژه">
      <div>
        {OPTIONS.map((o) => (
          <Checkbox
            key={o.key}
            label={o.label}
            checked={get(o.key) === '1'}
            onChange={() => set({ [o.key]: get(o.key) === '1' ? null : '1' })}
          />
        ))}
      </div>
    </Accordion>
  );
}
