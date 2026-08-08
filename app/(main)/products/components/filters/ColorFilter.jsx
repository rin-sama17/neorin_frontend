'use client';

import Accordion from '@/components/ui/Accordion';
import ColorSwatch from '@/components/ui/ColorSwatch';
import { useFilterParams } from '@/lib/useFilterParams';

export default function ColorFilter({ colors }) {
  const { getList, toggleInList } = useFilterParams();
  if (!colors?.length) return null;

  const selected = getList('colors');

  return (
    <Accordion title="رنگ" count={selected.length}>
      <div className="flex flex-wrap gap-3">
        {colors.map((c) => (
          <ColorSwatch
            key={c.id}
            hex={c.hex}
            name={c.name}
            selected={selected.includes(String(c.id))}
            onClick={() => toggleInList('colors', c.id)}
          />
        ))}
      </div>
    </Accordion>
  );
}
