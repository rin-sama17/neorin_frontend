"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Wand2,
  FolderTree,
  BookOpen,
  Shirt,
  Palette,
  Ruler,
  Tag,
  FileText,
  Images,
  SlidersHorizontal,
  ListChecks,
  Users,
  Settings,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Calculator,
} from "lucide-react";
import { useAuthorization } from "@/hooks/admin";
import { useAuth } from "@/(auth)/service/auth";

const menuGroups = [
  {
    title: " utama",
    items: [
      {
        title: "داشبورد",
        href: "/admin",
        icon: LayoutDashboard,
        permission: "dashboard.view",
      },
    ],
  },
  {
    title: "محصولات",
    items: [
      {
        title: "محصولات",
        href: "/admin/product",
        icon: Package,
        permission: "products.view",
      },
      {
        title: "محصولات اختصاصی",
        href: "/admin/custom-product",
        icon: Wand2,
        permission: "custom-products.view",
      },
      {
        title: "دسته‌بندی‌ها",
        href: "/admin/category",
        icon: FolderTree,
        permission: "categories.view",
      },
      {
        title: "ویژگی‌های دسته‌بندی",
        href: "/admin/category-attribute",
        icon: SlidersHorizontal,
        permission: "category-attributes.view",
      },
      {
        title: "مقادیر ویژگی‌ها",
        href: "/admin/category-value",
        icon: ListChecks,
        permission: "category-values.view",
      },
      {
        title: "پارچه‌ها",
        href: "/admin/fabric",
        icon: Shirt,
        permission: "fabrics.view",
      },
      {
        title: "رنگ‌ها",
        href: "/admin/color",
        icon: Palette,
        permission: "colors.view",
      },
      {
        title: "سایزها",
        href: "/admin/size",
        icon: Ruler,
        permission: "sizes.view",
      },
      {
        title: "تخفیف‌ها",
        href: "/admin/discount",
        icon: Tag,
        permission: "discounts.view",
      },
      {
        title: "پروفایل محاسبه",
        href: "/admin/calculation-profile",
        icon: Calculator,
        permission: "calculation-profiles.view",
      },
    ],
  },
  {
    title: "محتوا",
    items: [
      {
        title: "صفحات",
        href: "/admin/pages",
        icon: FileText,
        permission: "pages.view",
      },
      {
        title: "اسلایدرها",
        href: "/admin/slider",
        icon: Images,
        permission: "sliders.view",
      },
    ],
  },
  {
    title: "مدیریت",
    items: [
      {
        title: "کاربران",
        href: "/admin/users",
        icon: Users,
        permission: "users.view",
      },
      {
        title: "نقش‌ها",
        href: "/admin/roles",
        icon: ShieldCheck,
        permission: "roles.view",
      },
      {
        title: "تنظیمات",
        href: "/admin/setting",
        icon: Settings,
        permission: "settings.manage",
      },
    ],
  },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { isLoading, hasPermission } = useAuthorization();
  const { logout } = useAuth();

  const visibleGroups = isLoading
    ? menuGroups
    : menuGroups
        .map((group) => ({
          ...group,
          items: group.items.filter(
            (item) => !item.permission || hasPermission(item.permission),
          ),
        }))
        .filter((group) => group.items.length > 0);

  const isActive = (href) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-dvh sticky top-0 bg-[#1a1a3e] flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 h-16 shrink-0 border-b border-white/10">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-white font-bold text-lg">خوابینه</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          {collapsed ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-6 scrollbar-thin">
        {visibleGroups.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <p className="px-3 text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                {group.title}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm relative ${
                      active
                        ? "text-white bg-white/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                    title={collapsed ? item.title : undefined}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-secondary rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}
                    <item.icon size={18} className="shrink-0" />
                    {!collapsed && (
                      <span className="truncate">{item.title}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          onClick={() => logout()}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm ${
            collapsed ? "justify-center" : ""
          }`}
          title="خروج"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>خروج به سایت</span>}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
