"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, Menu, Sparkles } from "lucide-react";
const navLinks = [
  { title: "خانه", href: "/" },
  { title: "محصولات", href: "/products" },
  { title: "سفارش اختصاصی", href: "/custom-products" },
];

export default function StoreNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-1">
      <CategoryHeaderMenu />
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
            pathname === link.href
              ? "text-primary bg-primary/5"
              : "text-text-secondary hover:text-text-primary hover:bg-slate-50",
          )}
        >
          {link.title}
        </Link>
      ))}
    </nav>
  );
}
/**
 * khabime Design Tokens
 */
const BRAND = {
  colors: {
    navy: "#1E2468",
    orange: "#F5820A",
    cream: "#FBF8F2",
  },
};

/**
 * Temporary development data.
 * Replace with API data in production.
 */
const sampleData = {
  data: [
    {
      id: 1,
      name: "j jjj",
      icon: null,
      slug: "j-j",
      children: [
        {
          id: 2,
          name: "bhbjhb",
          description: "knhjbhjbhjbjb",
          slug: "bhbjhb",
          icon: null,
          parent_id: 1,
          children: [],
        },
        {
          id: 3,
          name: "kjbkhbkbb",
          description: "kjbkbkh",
          slug: "kjbkhbkbb",
          icon: "kjkbkh",
          parent_id: 1,
          children: [],
        },
        {
          id: 5,
          name: "ست روتختی",
          description: null,
          slug: "ست-روتختی",
          icon: null,
          parent_id: 1,
          children: [
            {
              id: 6,
              name: "bsbbsc",
              description: null,
              slug: "bsbbsc",
              icon: null,
              parent_id: 5,
              children: [],
            },
            {
              id: 7,
              name: "نوع دوخت",
              description: null,
              slug: "نوع-دوخت",
              icon: null,
              parent_id: 5,
              children: [],
            },
          ],
        },
      ],
    },
    {
      id: 4,
      name: "hbhjh",
      icon: "kjbk",
      slug: "hbhjh",
      children: [],
    },
  ],
  status: 200,
};

/**
 * Maximum number of top-level category columns.
 */
const MAX_COLUMNS = 4;

/**
 * Delay before closing the mega menu.
 */
const CLOSE_DELAY = 150;

/**
 * Category item with optional nested children.
 */
function CategoryTreeItem({ category }) {
  const children = category.children ?? [];
  const hasChildren = children.length > 0;

  return (
    <div className="flex flex-col">
      <a
        href={`/category/${category.slug}`}
        className="
          group/category-item
          flex items-center justify-between
          rounded-lg px-3 py-2
          text-[13.5px] text-[#1E2468]/80
          transition-colors duration-150
          hover:bg-[#1E2468]/[0.05]
          hover:text-[#1E2468]
        "
      >
        <span className="truncate">{category.name}</span>

        {hasChildren && (
          <ChevronLeft
            size={13}
            className="
              shrink-0
              text-[#1E2468]/30
              transition-all duration-150
              group-hover/category-item:-translate-x-0.5
              group-hover/category-item:text-[#F5820A]
            "
          />
        )}
      </a>

      {hasChildren && (
        <div
          className="
            mr-2 mt-0.5
            flex flex-col
            border-r border-[#1E2468]/[0.08]
            pr-2
          "
        >
          {children.map((child) => (
            <a
              key={child.id}
              href={`/category/${child.slug}`}
              className="
                truncate rounded-md
                px-3 py-1.5
                text-[12.5px] text-[#1E2468]/55
                transition-colors duration-150
                hover:bg-[#1E2468]/[0.04]
                hover:text-[#F5820A]
              "
            >
              {child.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Top-level category column.
 */
function CategoryColumn({ category }) {
  const children = category.children ?? [];
  const hasChildren = children.length > 0;

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <a
        href={`/category/${category.slug}`}
        className="
          mb-1 px-3
          text-[11px] font-bold
          uppercase tracking-wide
          transition-opacity
          hover:opacity-70
        "
        style={{ color: BRAND.colors.orange }}
      >
        {category.name}
      </a>

      {hasChildren ? (
        <div className="flex flex-col gap-0.5">
          {children.map((child) => (
            <CategoryTreeItem key={child.id} category={child} />
          ))}
        </div>
      ) : (
        <a
          href={`/category/${category.slug}`}
          className="
            rounded-lg px-3 py-2
            text-[12.5px] text-[#1E2468]/45
            transition-colors
            hover:bg-[#1E2468]/[0.04]
            hover:text-[#F5820A]
          "
        >
          مشاهده محصولات
        </a>
      )}
    </div>
  );
}

/**
 * khabime category mega menu.
 */
function CategoryHeaderMenu({ categories = sampleData.data }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const visibleCategories = categories.slice(0, MAX_COLUMNS);

  const columnCount = Math.max(1, visibleCategories.length);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const handleClose = () => {
    clearCloseTimer();

    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, CLOSE_DELAY);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      clearCloseTimer();
      setIsOpen(false);
    }
  };

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  return (
    <div
      dir="rtl"
      style={{
        fontFamily: "Vazirmatn, sans-serif",
      }}
      className="
        relative flex w-full
        items-center justify-center
        py-10
      "
    >
      <div
        className="relative"
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen((current) => !current)}
          className="
            flex items-center gap-1.5
            rounded-xl px-4 py-2
            text-[13.5px] font-medium
            transition-colors duration-150
          "
          style={{
            color: isOpen ? BRAND.colors.orange : BRAND.colors.navy,
            background: isOpen ? "rgba(30, 36, 104, 0.05)" : "transparent",
          }}
        >
          <Menu size={15} />

          <span>دسته‌بندی‌ها</span>
        </button>

        <div
          className={`
            absolute right-0 top-full z-50 pt-3
            transition-all duration-200

            ${
              isOpen
                ? "translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-1 opacity-0"
            }
          `}
          style={{
            width: `${columnCount * 220}px`,
            maxWidth: "92vw",
          }}
        >
          <div
            className="
              overflow-hidden
              rounded-2xl
              border border-[#1E2468]/[0.06]
              bg-white/95
              backdrop-blur-sm
            "
            style={{
              boxShadow:
                "0 2px 8px rgba(30,36,104,0.04), " +
                "0 20px 48px -16px rgba(30,36,104,0.22)",
            }}
          >
            <div
              className="grid gap-1 p-5"
              style={{
                gridTemplateColumns: `repeat(
                  ${columnCount},
                  minmax(0, 1fr)
                )`,
              }}
            >
              {visibleCategories.map((category) => (
                <CategoryColumn key={category.id} category={category} />
              ))}
            </div>

            <div
              className="
                flex items-center justify-between
                border-t border-[#1E2468]/[0.06]
                px-5 py-3
              "
              style={{
                background: "rgba(30, 36, 104, 0.02)",
              }}
            >
              <span className="text-[11.5px] text-[#1E2468]/45">
                جدیدترین طرح‌هایخوابینه را ببینید
              </span>

              <a
                href="/products"
                className="
                  text-[12px] font-semibold
                  transition-opacity
                  hover:opacity-70
                "
                style={{
                  color: BRAND.colors.orange,
                }}
              >
                مشاهده همه ←
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
