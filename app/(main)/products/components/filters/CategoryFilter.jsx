"use client";

import Accordion from "@/components/ui/Accordion";
import Checkbox from "@/components/ui/Checkbox";
import { useFilterParams } from "@/lib/useFilterParams";

export default function CategoryFilter({ categories }) {
  const { getList, toggleInList } = useFilterParams();
  if (!categories?.length) return null;
  const selected = getList("categories");

  return (
    <Accordion title="دسته‌بندی" count={selected.length}>
      <div>
        {categories.map((c) => (
          <Accordion key={c.id} title={c.name} count={c.children?.length}>
            <div classname="flex flex-col">
              <Checkbox
                label={c.name}
                checked={selected.includes(String(c.id))}
                onChange={() => toggleInList("categories", c.id)}
              />

              {c.children?.map((child, index) => (
                <Checkbox
                  key={index}
                  label={child.name}
                  checked={selected.includes(String(child.id))}
                  onChange={() => toggleInList("categories", child.id)}
                />
              ))}
            </div>
          </Accordion>
        ))}
      </div>
    </Accordion>
  );
}
