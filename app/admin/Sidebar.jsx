'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    Package,
    Ruler,
    FolderTree,
    Tag,
    FileText,
    Images,
    SlidersHorizontal,
    ListChecks,
    Shirt,
    Palette,
    Users,
    Settings,
    LayoutDashboard,
    Wand2,
} from 'lucide-react'

const sidebarItems = [
    { title: 'داشبورد', href: '/admin', icon: LayoutDashboard },
    { title: 'مدیریت محصولات', href: '/admin/product', icon: Package },
    { title: 'محصولات اختصاصی', href: '/admin/custom-product', icon: Wand2 },
    { title: 'مدیریت سایزهای محصول', href: '/admin/size', icon: Ruler },
    { title: 'مدیریت دسته‌بندی‌ها', href: '/admin/category', icon: FolderTree },
    { title: 'مدیریت تخفیف‌ها', href: '/admin/discount', icon: Tag },
    { title: 'مدیریت صفحات', href: '/admin/pages', icon: FileText },
    { title: 'مدیریت اسلایدرها', href: '/admin/slider', icon: Images },
    { title: 'ویژگی‌های دسته‌بندی', href: '/admin/category-attribute', icon: SlidersHorizontal },
    { title: 'مقادیر ویژگی‌ها', href: '/admin/category-value', icon: ListChecks },
    { title: 'مدیریت پارچه‌ها', href: '/admin/fabric', icon: Shirt },
    { title: 'مدیریت رنگ‌ها', href: '/admin/color', icon: Palette },
    { title: 'مدیریت کاربران', href: '/admin/users', icon: Users },
    { title: 'تنظیمات سایت', href: '/admin/setting', icon: Settings },
]

const Sidebar = () => {
    const pathname = usePathname()

    return (
        <aside className="sticky top-0 px-3 py-6">
            <nav className="flex flex-col gap-1">
                {sidebarItems.map(item => {
                    const active =
                        pathname === item.href ||
                        (item.href !== '/admin' && pathname.startsWith(item.href + '/'))

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                                flex items-center gap-3 border-r-2 px-4 py-2.5 rounded-l-lg
                                transition-all duration-150 text-sm
                                ${active
                                    ? 'border-white text-white bg-white/10'
                                    : 'border-transparent text-slate-300 hover:border-white/50 hover:text-white'
                                }
                            `}
                        >
                            <item.icon size={18} className="shrink-0" />
                            <span>{item.title}</span>
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}

export default Sidebar
