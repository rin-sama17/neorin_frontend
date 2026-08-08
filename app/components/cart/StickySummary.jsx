'use client'

import Link from 'next/link'
import { Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import { DashboardCard } from '../ui/Card'
import { formatToman, cn } from '@/lib/utils'

export function StickySummary({
    totals,
    checkoutHref,
    continueShoppingHref,
}) {
    const subtotal = totals?.subtotal || 0
    const shipping = totals?.shipping || 0
    const discount = totals?.discount || 0
    const total = totals?.total || 0

    return (
        <DashboardCard className="sticky top-24 flex flex-col gap-5">
            <h3 className="text-base font-semibold text-primary">
                خلاصه سفارش
            </h3>

            <div className="space-y-2.5 text-sm">
                <Row label="جمع کل" value={formatToman(subtotal)} />
                <Row
                    label="هزینه ارسال"
                    value={shipping === 0 ? 'رایگان' : formatToman(shipping)}
                />
                {discount > 0 && (
                    <Row
                        label="تخفیف"
                        value={`- ${formatToman(discount)}`}
                        tone="text-emerald-600"
                    />
                )}
                <div className="border-t border-gray-100 pt-2.5">
                    <Row
                        label="مبلغ قابل پرداخت"
                        value={formatToman(total)}
                        bold
                    />
                </div>
            </div>

            <Link
                href={checkoutHref}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-secondary text-sm font-medium text-white transition-colors duration-200 hover:bg-secondary/90">
                ادامه فرآیند خرید
            </Link>
            <Link
                href={continueShoppingHref}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-gray-200 text-sm font-medium text-primary transition-colors duration-200 hover:bg-gray-100">
                ادامه خرید
            </Link>

            <div className="space-y-2.5 border-t border-gray-100 pt-4 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-primary/60" />
                    <span>تحویل تخمینی: ۳ تا ۵ روز کاری</span>
                </div>
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary/60" />
                    <span>پرداخت امن و ضمانت اصالت کالا</span>
                </div>
                <div className="flex items-center gap-2">
                    <RotateCcw className="h-4 w-4 text-primary/60" />
                    <span>هفت روز ضمانت بازگشت کالا</span>
                </div>
            </div>
        </DashboardCard>
    )
}

function Row({ label, value, bold, tone }) {
    return (
        <div className="flex items-center justify-between">
            <span className="text-gray-400">{label}</span>
            <span
                className={cn(
                    bold ? 'text-base font-bold text-primary' : 'text-primary',
                    tone,
                )}>
                {value}
            </span>
        </div>
    )
}
