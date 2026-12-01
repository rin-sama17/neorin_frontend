'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
const sidebarItems = [
    {
        title: 'مدیریت محصولات',
        href: '/admin/product',
        icon: 'fa-box-open',
    },
    {
        title: 'مدیریت سایزهای محصول',
        href: '/admin/size',
        icon: 'fa-ruler-combined',
    },
    {
        title: 'مدیریت دسته‌بندی‌ها',
        href: '/admin/category',
        icon: 'fa-folder-tree',
    },
    {
        title: 'مدیریت تخفیف‌ها',
        href: '/admin/discount',
        icon: 'fa-tag',
    },
    {
        title: 'مدیریت صفحات',
        href: '/admin/pages',
        icon: 'fa-file-lines',
    },
    {
        title: 'مدیریت اسلایدرها',
        href: '/admin/slider',
        icon: 'fa-images',
    },
    {
        title: 'ویژگی‌های دسته‌بندی',
        href: '/admin/category-attribute',
        icon: 'fa-sliders',
    },
    {
        title: 'مقادیر ویژگی‌ها',
        href: '/admin/category-value',
        icon: 'fa-list-check',
    },
    {
        title: 'مدیریت پارچه‌ها',
        href: '/admin/fabric',
        icon: 'fa-shirt',
    },

    {
        title: 'مدیریت رنگ‌ها',
        href: '/admin/color',
        icon: 'fa-palette',
    },
    {
        title: 'مدیریت کاربران',
        href: '/admin/users',
        icon: 'fa-users',
    },
    {
        title: 'مدیریت ادمین‌ها',
        href: '/admin/admin',
        icon: 'fa-user-gear',
    },
    {
        title: 'تنظیمات سایت',
        href: '/admin/setting',
        icon: 'fa-gear',
    },
]
const Sidebar = () => {
    const pathname = usePathname()

    return (
        <aside className="sticky top-0 px-3 py-1">
            <nav className="flex flex-col gap-1">
                {sidebarItems.map(item => {
                    const active =
                        pathname === item.href ||
                        pathname.startsWith(item.href + '/')

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
        flex items-center gap-3 border-r-2 px-4 py-2.5
        transition-all duration-150
        ${
            active
                ? 'border-white text-white'
                : 'border-transparent text-slate-500 hover:border-slate-700 hover:text-slate-200'
        }
    `}>
                            <i
                                className={`fa-solid ${item.icon} w-5 text-center`}
                            />
                            <span className="text-sm">{item.title}</span>
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}

export default Sidebar
