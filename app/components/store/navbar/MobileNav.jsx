"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Package,
  ShoppingCart,
  Apple,
  User,
  BedDouble,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_ITEMS = [
  { href: "/", label: "خانه", icon: House },
  { href: "/products", label: "محصولات", icon: BedDouble },
  { href: "/categories", label: "دسته بندی", icon: Apple },
  { href: "/cart", label: "سبد خرید", icon: ShoppingCart },
  { href: "/dashboard/profile", label: "پروفایل", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky  bottom-0 z-40 flex items-center justify-around  bg-primary/90 px-2   backdrop-blur-xl md:hidden">
      {MOBILE_ITEMS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium"
          >
            <Icon
              className={cn(
                "h-5 w-5",
                active ? "text-secondary" : "text-gray-400",
              )}
            />
            <span className={active ? "text-secondary" : "text-gray-400"}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
