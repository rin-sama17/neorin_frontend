"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import UserNavigations from "./navbar/UserNavigations";

const navLinks = [
  { title: "خانه", href: "/", exact: true },
  { title: "محصولات", href: "/products" },
  { title: "دسته بندی ها", href: "/categories" },
  { title: "درباره ما", href: "/about-us" },
];

const accountLinks = [
  { title: "حساب کاربری", href: "/dashboard", exact: true },
  { title: "علاقه‌مندی‌ها", href: "/dashboard/favorites" },
];

export default function MobileMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  const close = () => setOpen(false);

  useEffect(() => setMounted(true), []);

  // با تغییر مسیر (حتی دکمه Back مرورگر) منو بسته می‌شود
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 768px)");

    const onKeyDown = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !panelRef.current) return;

      // نگه داشتن فوکوس داخل منو
      const items = panelRef.current.querySelectorAll("a, button, input");
      const first = items[0];
      const last = items[items.length - 1];
      const outside = !panelRef.current.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };

    const onResize = (e) => e.matches && setOpen(false);

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      trigger?.focus();
    };
  }, [open]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("search").trim();
    if (!query) return;

    close();
    router.push(`/products?search=${encodeURIComponent(query)}`);
  };

  const renderLink = ({ title, href, exact }) => {
    const active = exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

    return (
      <Link
        key={href}
        href={href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={cn(
          "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
          active
            ? "bg-primary/5 text-primary"
            : "text-text-secondary hover:bg-slate-50",
        )}
      >
        {title}
      </Link>
    );
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="icon-btn md:hidden"
          aria-label="باز کردن منو"
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Portal تا backdrop-filter یا transform هدر جای منو را خراب نکند */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div dir="rtl" className="fixed inset-0 z-50 md:hidden">
                <motion.div
                  className="absolute inset-0 bg-black/30"
                  onClick={close}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />

                <motion.div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="منوی سایت"
                  className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col overflow-y-auto overscroll-contain bg-white p-6 shadow-xl"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "tween", duration: 0.25 }}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      نئورین
                    </span>
                    <button
                      type="button"
                      autoFocus
                      onClick={close}
                      className="icon-btn"
                      aria-label="بستن منو"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <form
                    role="search"
                    onSubmit={handleSearch}
                    className="relative mb-6"
                  >
                    <input
                      type="search"
                      name="search"
                      enterKeyHint="search"
                      aria-label="جستجوی محصولات"
                      placeholder="جستجو..."
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-4 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </form>

                  <nav className="flex flex-col gap-1">
                    {navLinks.map(renderLink)}
                    <hr className="my-3 border-slate-100" />
                    {accountLinks.map(renderLink)}
                  </nav>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
