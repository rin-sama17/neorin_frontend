import Link from 'next/link'
import { formatToman } from '@/lib/utils'

const CartSummary = ({ cart }) => (
    <aside className="sticky top-6 bg-white rounded-2xl shadow-card p-5 flex flex-col gap-1">
        <h3 className="font-semibold text-text-primary mb-3">خلاصه سفارش</h3>

        <div className="flex items-center justify-between py-2 text-sm">
            <span className="text-text-secondary">تعداد کالا</span>
            <span className="text-text-primary">{cart.count}</span>
        </div>
        <div className="flex items-center justify-between py-2 text-sm">
            <span className="text-text-secondary">جمع کالاها</span>
            <span className="text-text-primary">{formatToman(cart.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between py-2 text-sm">
            <span className="text-text-secondary">ارسال</span>
            <span className="text-text-primary">
                {cart.shipping === 0 ? 'رایگان' : formatToman(cart.shipping)}
            </span>
        </div>

        <div className="border-t border-slate-100 my-2" />

        <div className="flex items-center justify-between py-2 text-sm">
            <span className="font-semibold text-text-primary">مبلغ قابل پرداخت</span>
            <span className="font-bold text-primary text-base">{formatToman(cart.total)}</span>
        </div>

        <Link
            href="/checkout"
            className="mt-4 btn btn-primary w-full"
        >
            ادامه فرایند خرید
        </Link>
    </aside>
)

export default CartSummary
