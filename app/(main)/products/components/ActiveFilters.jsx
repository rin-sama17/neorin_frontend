'use client';

import { AnimatePresence } from 'framer-motion';
import FilterChip from '@/components/ui/FilterChip';
import { useFilterParams } from '@/lib/useFilterParams';

export default function ActiveFilters({ filters }) {
  const { get, getList, remove, resetAll } = useFilterParams();

  const chips = [];

  const search = get('search');
  if (search) chips.push({ key: 'search', label: `«${search}»`, onRemove: () => remove('search') });

  getList('categories').forEach((id) => {
    const item = filters.categories.find((c) => String(c.id) === id);
    if (item) chips.push({ key: `cat-${id}`, label: item.name, onRemove: () => remove('categories', id) });
  });

  getList('sizes').forEach((id) => {
    const item = filters.sizes.find((s) => String(s.id) === id);
    if (item) chips.push({ key: `size-${id}`, label: `${item.width}×${item.height}`, onRemove: () => remove('sizes', id) });
  });

  getList('colors').forEach((id) => {
    const item = filters.colors.find((c) => String(c.id) === id);
    if (item) chips.push({ key: `color-${id}`, label: item.name, onRemove: () => remove('colors', id) });
  });

  getList('fabrics').forEach((id) => {
    const item = filters.fabrics.find((f) => String(f.id) === id);
    if (item) chips.push({ key: `fabric-${id}`, label: item.title, onRemove: () => remove('fabrics', id) });
  });

  (filters.attributes || []).forEach((attr) => {
    const paramKey = `attributes[${attr.id}]`;
    const selected = getList(paramKey);
    selected.forEach((valId) => {
      const val = attr.category_values.find((v) => String(v.id) === valId);
      if (val) {
        chips.push({
          key: `attr-${attr.id}-${valId}`,
          label: val.value,
          onRemove: () => remove(paramKey, valId),
        });
      }
    });
  });

  if (get('available') === '1') chips.push({ key: 'available', label: 'موجود', onRemove: () => remove('available') });
  if (get('special') === '1') chips.push({ key: 'special', label: 'ویژه', onRemove: () => remove('special') });

  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-5">
      <AnimatePresence>
        {chips.map((c) => (
          <FilterChip key={c.key} label={c.label} onRemove={c.onRemove} />
        ))}
      </AnimatePresence>
      <button type="button" onClick={resetAll} className="text-xs text-secondary hover:underline px-1">
        حذف همه فیلترها
      </button>
    </div>
  );
}
