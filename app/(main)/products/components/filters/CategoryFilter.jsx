'use client';

import Accordion from '@/components/ui/Accordion';
import Checkbox from '@/components/ui/Checkbox';
import { useFilterParams } from '@/lib/useFilterParams';

export default function CategoryFilter({ categories }) {
  const { getList, toggleInList } = useFilterParams();
  if (!categories?.length) return null;

  const selected = getList('categories');

  return (
    <Accordion title="دسته‌بندی" count={selected.length}>
      <div>
        {categories.map((c) => (
          <Checkbox
            key={c.id}
            label={c.name}
            checked={selected.includes(String(c.id))}
            onChange={() => toggleInList('categories', c.id)}
          />
        ))}
      </div>
    </Accordion>
  );
}
