'use client';

import Accordion from '@/components/ui/Accordion';
import RangeSlider from '@/components/ui/RangeSlider';
import { useFilterParams } from '@/lib/useFilterParams';

export default function PriceFilter({ range }) {
  const { get, set } = useFilterParams();
  if (!range || range.min === range.max) return null;

  const min = get('min_price') ? Number(get('min_price')) : range.min;
  const max = get('max_price') ? Number(get('max_price')) : range.max;

  return (
    <Accordion title="محدوده قیمت">
      <RangeSlider
        min={range.min}
        max={range.max}
        valueMin={min}
        valueMax={max}
        step={Math.max(10000, Math.round((range.max - range.min) / 100))}
        onChangeEnd={(newMin, newMax) =>
          set({
            min_price: newMin > range.min ? newMin : null,
            max_price: newMax < range.max ? newMax : null,
          })
        }
      />
    </Accordion>
  );
}
