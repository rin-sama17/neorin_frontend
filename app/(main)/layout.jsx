'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useCartContext } from '@/context/CartContext'
import TopBar from '@/components/store/TopBar'
import StoreNav from '@/components/store/StoreNav'
import MobileMenu from '@/components/store/MobileMenu'
import Footer from '@/components/footer/Footer'

function NavContainer({ children }) {
    const [showNavbar, setShowNavbar] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                setShowNavbar(false)
            } else {
                setShowNavbar(true)
            }
            setLastScrollY(window.scrollY)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    return (
        <div
            className={cn(
                'sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-transform duration-300 border-b border-slate-100',
                showNavbar ? 'translate-y-0' : '-translate-y-full',
            )}
        >
            {children}
        </div>
    )
}

function SearchBar() {
    return (
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
                <input
                    type="text"
                    placeholder="جستجوی محصولات..."
                    className="w-full h-10 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
            </div>
        </div>
    )
}

export default function StoreLayout({ children }) {
    const { count } = useCartContext()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-background">
            <TopBar />
            <NavContainer>
                <div className="container">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-8">
                            <Link href="/" className="flex items-center gap-2 shrink-0">
                                <h1 className="text-xl font-bold text-primary tracking-tight">
                                    Breeze
                                </h1>
                            </Link>
                            <SearchBar />
                        </div>

                        <StoreNav />

                        <div className="flex items-center gap-2">
                            <Link
                                href="/dashboard/favorites"
                                className="icon-btn relative hidden md:flex"
                                aria-label="علاقه‌مندی‌ها"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                                </svg>
                            </Link>
                            <Link
                                href="/dashboard/cart"
                                className="icon-btn relative"
                                aria-label="سبد خرید"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                                </svg>
                                {count > 0 && (
                                    <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {count > 99 ? '99+' : count}
                                    </span>
                                )}
                            </Link>
                            <Link
                                href="/dashboard"
                                className="icon-btn hidden md:flex"
                                aria-label="حساب کاربری"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </Link>
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="icon-btn md:hidden"
                                aria-label="منو"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </NavContainer>

            <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

            <main>{children}</main>

            <Footer />
        </div>
    )
}
