import Link from 'next/link'
import Image from 'next/image'

const CartItemInfo = ({ item }) => {
    const image = `${process.env.NEXT_PUBLIC_BACKEND_URL}/${item.product?.images}`

    return (
        <div className="flex gap-4">
            <Link
                href={`/products/${item.product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <Image
                    src={image}
                    alt={item.product.title}
                    fill
                    sizes="96px"
                    className="object-cover transition duration-300 hover:scale-105"
                />
            </Link>

            <div className="min-w-0 flex-1">
                <Link
                    href={`/products/${item.product.slug}`}
                    className="line-clamp-2 text-sm font-semibold text-slate-800 transition hover:text-primary">
                    {item.product.title}
                </Link>

                <div className="mt-3 flex flex-wrap gap-2">
                    {item.product.discount > 0 && (
                        <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-600">
                            %{item.product.discount} تخفیف
                        </span>
                    )}

                    {item.product.stock >= 1 && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
                            موجود
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CartItemInfo
