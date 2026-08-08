'use client';

import Accordion from '@/components/ui/Accordion';
import Checkbox from '@/components/ui/Checkbox';
import { useFilterParams } from '@/lib/useFilterParams';

// Renders one Accordion per category attribute. Nothing here is hardcoded —
// attribute names and their possible values come entirely from `category.attributes`.
export default function DynamicAttributeFilter({ attributes }) {
  const { getList, toggleInList } = useFilterParams();

  if (!attributes?.length) return null;

  return (
    <>
      {attributes.map((attr) => {
        if (!attr.category_values?.length) return null; // hide attributes with no values
        const paramKey = `attributes[${attr.id}]`;
        const selected = getList(paramKey);

        return (
          <Accordion key={attr.id} title={attr.name} count={selected.length}>
            <div>
              {attr.category_values.map((val) => (
                <Checkbox
                  key={val.id}
                  label={val.value}
                  subLabel={val.price > 0 ? `+${val.price.toLocaleString()}` : null}
                  checked={selected.includes(String(val.id))}
                  onChange={() => toggleInList(paramKey, val.id)}
                />
              ))}
            </div>
          </Accordion>
        );
      })}
    </>
  );
}
