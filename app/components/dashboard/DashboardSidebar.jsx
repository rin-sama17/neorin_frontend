"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Package,
  ShoppingCart,
  Heart,
  Clock,
  MapPin,
  User,
  Bell,
  LifeBuoy,
  LogOut,
  ChevronsLeft,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/(auth)/service/auth";

const NAV_ITEMS = [
  { href: "/dashboard", label: "داشبورد", icon: LayoutGrid },
  { href: "/dashboard/orders", label: "سفارش‌ها", icon: Package },
  { href: "/dashboard/cart", label: "سبد خرید", icon: ShoppingCart },
  { href: "/dashboard/wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { href: "/dashboard/history", label: "بازدید اخیر", icon: Clock },
  { href: "/dashboard/addresses", label: "آدرس‌ها", icon: MapPin },
  { href: "/dashboard/profile", label: "پروفایل", icon: User },
  { href: "/dashboard/notifications", label: "اعلان‌ها", icon: Bell },
  { href: "/dashboard/support", label: "پشتیبانی", icon: LifeBuoy },
];

// DashboardSidebar — desktop/tablet only. Renders MobileBottomNavigation
// for small screens instead (see that component).
export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();

  return (
    <motion.aside
      animate={{ width: collapsed ? 84 : 264 }}
      transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
      className="sticky top-0 hidden h-dvh shrink-0 flex-col border-l border-gray-100 bg-white px-3 py-6 lg:flex"
    >
      <div
        className={cn(
          "mb-8 flex items-center gap-2 px-3",
          collapsed && "justify-center px-0",
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white font-bold">
          ن
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-primary">خوابینه</span>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "text-primary"
                  : "text-gray-400 hover:text-primary hover:bg-gray-100",
                collapsed && "justify-center",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-primary/[0.07]"
                  transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px] shrink-0" />
              {!collapsed && (
                <span className="relative z-10">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => logout()}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500",
          collapsed && "justify-center",
        )}
      >
        <LogOut className="h-[18px] w-[18px] shrink-0" />
        {!collapsed && <span>خروج</span>}
      </button>

      <button
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? "باز کردن منو" : "جمع کردن منو"}
        className="mt-4 flex h-9 w-9 items-center justify-center self-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-primary"
      >
        <ChevronsLeft
          className={cn(
            "h-4 w-4 transition-transform",
            collapsed && "rotate-180",
          )}
        />
      </button>
    </motion.aside>
  );
}
