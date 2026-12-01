import Link from 'next/link'
import { getSizes } from '../services'
import SizeList from './SizeList'

const Page = async ({ searchParams }) => {
    const { product_id: productId } = await searchParams

    const sizes = await getSizes()

    const filteredSizes = sizes.data?.filter(
        size => !productId || size.product?.id === Number(productId),
    )

    const currentProduct = filteredSizes?.[0]?.product

    return (
        <div className="w-full">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                        مدیریت سایز محصولات
                    </h1>

                    {productId && (
                        <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm">
                            <Link
                                href="/admin/size"
                                className="text-slate-400 hover:text-red-500 transition">
                                <i className="fa-solid fa-xmark" />
                            </Link>
                            <span className="text-slate-500">محصول:</span>
                            <span className="font-medium text-slate-800">
                                {currentProduct?.title ?? `#${productId}`}
                            </span>
                        </div>
                    )}
                </div>

                <Link
                    href={
                        productId
                            ? `/admin/size/create?product_id=${productId}`
                            : '/admin/size/create'
                    }
                    className="btn btn-secondary">
                    <i className="fa-solid fa-plus" />
                    <span>سایز جدید</span>
                </Link>
            </div>

            <SizeList sizes={filteredSizes} />
        </div>
    )
}

export default Page
