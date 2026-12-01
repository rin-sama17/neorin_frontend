"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, LayoutGrid } from "lucide-react";

function SidebarItem({ category, active, onSelect }) {
  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => {
        if (typeof window !== "undefined" && window.innerWidth >= 768) {
          onSelect();
        }
      }}
      className={`flex w-full items-center justify-between gap-1 rounded-xl px-2 py-2.5 text-right text-xs transition-colors duration-150 md:gap-2 md:px-3 md:text-[13.5px] ${
        active
          ? "bg-primary/6 text-primary"
          : "text-primary/70 hover:bg-primary/4 hover:text-primary"
      }`}
    >
      <span className="flex min-w-0 items-center gap-1.5 md:gap-2.5">
        <span
          className={`flex size-6 shrink-0 items-center justify-center rounded-lg md:size-7 ${
            active ? "bg-primary text-white" : "bg-primary/6 text-primary/40"
          }`}
        >
          <LayoutGrid size={12} />
        </span>

        <span className="min-w-0 whitespace-normal break-words leading-5">
          {category.name}
        </span>
      </span>

      {category.children?.length > 0 && (
        <ChevronLeft
          size={12}
          className={`shrink-0 ${
            active ? "text-secondary" : "text-primary/25"
          }`}
        />
      )}
    </button>
  );
}

function ChildColumn({ node }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Link
        href={`/category/${node.slug}`}
        className="flex items-center gap-1 text-xs font-bold leading-5 text-primary hover:text-secondary md:text-[13px]"
      >
        {node.name}
        {node.children?.length > 0 && <ChevronLeft size={12} />}
      </Link>

      {node.children?.length > 0 && (
        <div className="flex flex-col gap-1.5 border-r border-primary/8 pr-2 md:pr-3">
          {node.children.map((leaf) => (
            <Link
              key={leaf.id}
              href={`/category/${leaf.slug}`}
              className="text-[11px] leading-5 text-primary/55 hover:text-secondary md:text-[12.5px]"
            >
              {leaf.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyCategory({ category }) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center gap-2 text-center">
      <span className="text-xs font-medium text-primary/50">
        زیردسته‌ای برای این دسته ثبت نشده
      </span>

      {category && (
        <Link
          href={`/category/${category.slug}`}
          className="text-xs font-semibold text-secondary"
        >
          مشاهده محصولات ←
        </Link>
      )}
    </div>
  );
}

export default function CategoryExplorer({ categories }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? null);

  const activeCategory = categories.find((c) => c.id === activeId);

  return (
    <div
      dir="rtl"
      style={{ fontFamily: "Vazirmatn, sans-serif" }}
      className="flex min-h-[400px] w-full overflow-hidden rounded-2xl border border-primary/6 bg-white shadow-xs md:min-h-[500px] md:max-h-[650px]"
    >
      {/* Sidebar: همیشه نمایش داده می‌شود */}
      <nav className="flex w-28 shrink-0 flex-col gap-0.5 overflow-y-auto border-l border-primary/6 bg-primary/[0.02] p-1.5 sm:w-32 sm:p-2 md:w-64 md:gap-1 md:p-3">
        {categories.map((cat) => (
          <SidebarItem
            key={cat.id}
            category={cat}
            active={cat.id === activeId}
            onSelect={() => setActiveId(cat.id)}
          />
        ))}
      </nav>

      {/* Subcategories */}
      <div className="min-w-0 flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8">
        {activeCategory?.children?.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
            {activeCategory.children.map((child) => (
              <ChildColumn key={child.id} node={child} />
            ))}
          </div>
        ) : (
          <EmptyCategory category={activeCategory} />
        )}
      </div>
    </div>
  );
}
