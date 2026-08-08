'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
    { title: 'خانه', href: '/' },
    { title: 'محصولات', href: '/products' },
    { title: 'سفارش اختصاصی', href: '/custom-products' },
]

export default function StoreNav() {
    const pathname = usePathname()

    return (
        <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                        pathname === link.href
                            ? 'text-primary bg-primary/5'
                            : 'text-text-secondary hover:text-text-primary hover:bg-slate-50',
                    )}
                >
                    {link.title}
                </Link>
            ))}
        </nav>
    )
}
