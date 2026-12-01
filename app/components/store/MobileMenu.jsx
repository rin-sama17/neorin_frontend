"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import UserNavigations from "./navbar/UserNavigations";

const navLinks = [
  { title: "خانه", href: "/" },
  { title: "محصولات", href: "/products" },
  { title: "سفارش اختصاصی", href: "/custom-products" },
];

export default function MobileMenu() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  return (
    <>
      <div className="flex items-center gap-2">
        <UserNavigations />
        <button
          onClick={() => setOpen(!open)}
          className="icon-btn md:hidden"
          aria-label="منو"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={onClose} />
          <div className="absolute top-0 right-0 w-72 h-full bg-white shadow-xl p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-bold text-primary">خوابینه</span>
              <button onClick={onClose} className="icon-btn">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="جستجو..."
                className="w-full h-10 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    pathname === link.href
                      ? "text-primary bg-primary/5"
                      : "text-text-secondary hover:bg-slate-50",
                  )}
                >
                  {link.title}
                </Link>
              ))}
              <hr className="my-3 border-slate-100" />
              <Link
                href="/dashboard"
                onClick={onClose}
                className="px-4 py-3 rounded-xl text-sm font-medium text-text-secondary hover:bg-slate-50"
              >
                حساب کاربری
              </Link>
              <Link
                href="/dashboard/favorites"
                onClick={onClose}
                className="px-4 py-3 rounded-xl text-sm font-medium text-text-secondary hover:bg-slate-50"
              >
                علاقه‌مندی‌ها
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
