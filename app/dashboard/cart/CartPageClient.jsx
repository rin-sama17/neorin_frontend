'use client'

import { ShoppingCart } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { CartItem } from '@/components/cart/CartItem'
import { StickySummary } from '@/components/cart/StickySummary'
import { EmptyState } from '@/components/ui/EmptyState'
import { useCartContext } from '@/context/CartContext'

export function CartPageClient() {
    const { cart } = useCartContext()

    if (cart?.items?.length === 0) {
        return (
            <EmptyState
                icon={<ShoppingCart className="h-7 w-7" />}
                title="سبد خرید شما خالی است"
                description="محصولات مورد علاقه‌تان را به سبد خرید اضافه کنید تا اینجا نمایش داده شوند."
                actionLabel="مشاهده محصولات"
                actionHref="/products"
            />
        )
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-xl font-bold text-primary">سبد خرید</h1>
                <p className="mt-1 text-sm text-text-secondary">
                    {cart.items.length} کالا در سبد خرید شما
                </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {cart.items.map(item => (
                            <CartItem key={item.id} item={item} />
                        ))}
                    </AnimatePresence>
                </div>

                <StickySummary
                    totals={cart.totals}
                    coupon={cart.coupon}
                    couponError={''}
                    onApplyCoupon={() => {}}
                    onRemoveCoupon={() => {}}
                    checkoutHref="/dashboard/checkout"
                    continueShoppingHref="/products"
                />
            </div>
        </div>
    )
}
