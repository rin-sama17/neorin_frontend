"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, LayoutGrid } from "lucide-react";

// ---- sidebar item -----------------------------------------------

function SidebarItem({ category, active, onEnter }) {
  return (
    <button
      onMouseEnter={onEnter}
      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-right text-[13.5px] font-medium transition-colors duration-150 ${
        active
          ? "bg-primary/6 text-primary"
          : "text-primary/70 hover:bg-primary/4 hover:text-primary"
      }`}
    >
      <span className="flex items-center gap-2.5">
        <span
          className={`flex size-7 items-center justify-center rounded-lg ${
            active ? "bg-primary text-white" : "bg-primary/6 text-primary/40"
          }`}
        >
          <LayoutGrid size={13} />
        </span>
        {category.name}
      </span>
      {category.children?.length > 0 && (
        <ChevronLeft
          size={14}
          className={active ? "text-secondary" : "text-primary/25"}
        />
      )}
    </button>
  );
}

// ---- child column ------------------------------------------------

function ChildColumn({ node }) {
  return (
    <div className="flex flex-col gap-2">
      <Link
        href={`/products?categories=${node.id}`}
        className="flex items-center gap-1 text-[13px] font-bold text-primary hover:text-secondary"
      >
        {node.name}
        {node.children?.length > 0 && <ChevronLeft size={12} />}
      </Link>
      {node.children?.length > 0 && (
        <div className="flex flex-col gap-1.5 border-r border-primary/8 pr-3">
          {node.children.map((leaf) => (
            <Link
              key={leaf.id}
              href={`/products?categories=${leaf.id}`}
              className="text-[12.5px] text-primary/55 hover:text-secondary"
            >
              {leaf.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ---- main component -----------------------------------------------

export default function NavCategory({ categories }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0]?.id ?? null);
  const closeTimer = useRef(null);
  const wrapperRef = useRef(null);

  const activeCategory = categories.find((c) => c.id === activeId);

  // یک هندلر هاور روی کل wrapper (دکمه + پنل با هم) — دیگه فاصله‌ی
  // بین دکمه و پنل باعث خروج از حالت هاور نمیشه، چون هر دو داخل
  // همین یک محدوده هستن.
  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  // بستن با کلیک بیرون از منو (برای موبایل/تاچ که هاور معنی نداره)
  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // بستن با کلید Escape
  useEffect(() => {
    if (!open) return;
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      dir="rtl"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative hidden md:block"
    >
      <Link
        aria-haspopup="true"
        aria-expanded={open}
        href="/categories"
        className="px-4 py-2 rounded-xl text-sm font-medium gap-2 text-text-secondary hover:text-text-primary hover:bg-slate-50 flex transition-all duration-200"
      >
        <LayoutGrid size={15} />
        دسته‌بندی کالاها
      </Link>

      {/* backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed h-dvh inset-0 z-40 bg-primary/20 backdrop-blur-[1px] transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* پنل — absolute و مستقیم چسبیده به دکمه، بدون هیچ فاصله‌ای.
         pt-2 فقط یک padding داخل همون wrapper هاور-داره، نه یک gap واقعی. */}
      <div
        onMouseLeave={() => setOpen(false)}
        className={`absolute right-0 top-full z-50 pt-2 transition-all duration-150 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="flex h-[60vh] max-h-[520px] w-[720px] max-w-[90vw] overflow-hidden rounded-2xl border border-primary/6 bg-white shadow-2xl shadow-primary/20">
          {/* راست — دسته‌های اصلی */}
          <nav className="flex w-60 shrink-0 flex-col gap-0.5 overflow-y-auto border-l border-primary/6 bg-primary/[0.02] p-3">
            {categories.map((cat) => (
              <SidebarItem
                key={cat.id}
                category={cat}
                active={cat.id === activeId}
                onEnter={() => setActiveId(cat.id)}
              />
            ))}
          </nav>

          {/* چپ — زیردسته‌های دسته‌ی فعال */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeCategory?.children?.length > 0 ? (
              <div className="grid grid-cols-3 gap-6">
                {activeCategory.children.map((child) => (
                  <ChildColumn key={child.id} node={child} />
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                <span className="text-[13.5px] font-medium text-primary/50">
                  زیردسته‌ای برای این دسته ثبت نشده
                </span>
                {activeCategory && (
                  <Link
                    href={`/products?categories=${activeCategory.id}`}
                    className="text-[13px] font-semibold text-secondary"
                  >
                    مشاهده محصولات ←
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
