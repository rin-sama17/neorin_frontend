import Link from 'next/link'

const EmptyCart = () => {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
                <i className="fa-solid fa-cart-shopping text-2xl text-slate-400" />
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
                سبد خرید شما خالی است
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                محصولی به سبد خرید اضافه نکرده‌اید.
            </p>

            <Link
                href="/products"
                className="mt-8 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-black">
                مشاهده محصولات
            </Link>
        </div>
    )
}

export default EmptyCart
