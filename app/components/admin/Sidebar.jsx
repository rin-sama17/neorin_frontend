'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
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
    ChevronLeft,
    ChevronRight,
    LogOut,
    User,
    Calculator,
} from 'lucide-react'

const menuGroups = [
    {
        title: ' utama',
        items: [
            { title: 'داشبورد', href: '/admin', icon: LayoutDashboard },
        ],
    },
    {
        title: 'محصولات',
        items: [
            { title: 'محصولات', href: '/admin/product', icon: Package },
            { title: 'محصولات اختصاصی', href: '/admin/custom-product', icon: Wand2 },
            { title: 'دسته‌بندی‌ها', href: '/admin/category', icon: FolderTree },
            { title: 'ویژگی‌های دسته‌بندی', href: '/admin/category-attribute', icon: SlidersHorizontal },
            { title: 'مقادیر ویژگی‌ها', href: '/admin/category-value', icon: ListChecks },
            { title: 'پارچه‌ها', href: '/admin/fabric', icon: Shirt },
            { title: 'رنگ‌ها', href: '/admin/color', icon: Palette },
            { title: 'سایزها', href: '/admin/size', icon: Ruler },
            { title: 'تخفیف‌ها', href: '/admin/discount', icon: Tag },
            { title: 'پروفایل محاسبه', href: '/admin/calculation-profile', icon: Calculator },
        ],
    },
    {
        title: 'محتوا',
        items: [
            { title: 'صفحات', href: '/admin/pages', icon: FileText },
            { title: 'اسلایدرها', href: '/admin/slider', icon: Images },
        ],
    },
    {
        title: 'مدیریت',
        items: [
            { title: 'کاربران', href: '/admin/users', icon: Users },
            { title: 'تنظیمات', href: '/admin/setting', icon: Settings },
        ],
    },
]

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false)
    const pathname = usePathname()

    const isActive = href => {
        if (href === '/admin') return pathname === '/admin'
        return pathname.startsWith(href)
    }

    return (
        <motion.aside
            animate={{ width: collapsed ? 72 : 260 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-screen sticky top-0 bg-[#1a1a3e] flex flex-col overflow-hidden"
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
                            <span className="text-white font-bold text-lg">Breeze</span>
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
                {menuGroups.map(group => (
                    <div key={group.title}>
                        {!collapsed && (
                            <p className="px-3 text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                                {group.title}
                            </p>
                        )}
                        <div className="space-y-0.5">
                            {group.items.map(item => {
                                const active = isActive(item.href)
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm relative ${
                                            active
                                                ? 'text-white bg-white/10'
                                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                                        }`}
                                        title={collapsed ? item.title : undefined}
                                    >
                                        {active && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-secondary rounded-full"
                                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                        <item.icon size={18} className="shrink-0" />
                                        {!collapsed && (
                                            <span className="truncate">{item.title}</span>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="shrink-0 border-t border-white/10 p-3">
                <Link
                    href="/"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm ${
                        collapsed ? 'justify-center' : ''
                    }`}
                    title="خروج"
                >
                    <LogOut size={18} className="shrink-0" />
                    {!collapsed && <span>خروج به سایت</span>}
                </Link>
            </div>
        </motion.aside>
    )
}

export default Sidebar
