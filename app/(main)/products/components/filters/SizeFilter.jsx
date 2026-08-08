'use client';

import Accordion from '@/components/ui/Accordion';
import Checkbox from '@/components/ui/Checkbox';
import { useFilterParams } from '@/lib/useFilterParams';

export default function SizeFilter({ sizes }) {
  const { getList, toggleInList } = useFilterParams();
  if (!sizes?.length) return null;

  const selected = getList('sizes');

  return (
    <Accordion title="سایز" count={selected.length}>
      <div>
        {sizes.map((s) => (
          <Checkbox
            key={s.id}
            label={`${s.width}×${s.height}`}
            checked={selected.includes(String(s.id))}
            onChange={() => toggleInList('sizes', s.id)}
          />
        ))}
      </div>
    </Accordion>
  );
}
