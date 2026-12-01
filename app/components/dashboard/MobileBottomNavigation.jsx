"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Package, ShoppingCart, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_ITEMS = [
  { href: "/dashboard", label: "داشبورد", icon: LayoutGrid },
  { href: "/dashboard/orders", label: "سفارش‌ها", icon: Package },
  { href: "/dashboard/cart", label: "سبد خرید", icon: ShoppingCart },
  { href: "/dashboard/wishlist", label: "علاقه‌مندی", icon: Heart },
  { href: "/dashboard/profile", label: "پروفایل", icon: User },
];

export function MobileBottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-gray-100 bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-xl lg:hidden">
      {MOBILE_ITEMS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} className="flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium">
            <Icon className={cn("h-5 w-5", active ? "text-secondary" : "text-gray-400")} />
            <span className={active ? "text-primary" : "text-gray-400"}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
