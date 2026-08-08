import { customProductApi } from '@/lib/custom-product-api'
import ConfiguratorPage from './ConfiguratorPage'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export async function generateMetadata({ params }) {
    await params
    return {
        title: `سفارش اختصاصی | Breeze`,
    }
}

const page = async ({ params }) => {
    const { slug } = await params
    let product
    try {
        product = await customProductApi.detail(slug)
    } catch {
        return (
            <div className="container py-24 text-center">
                <p className="text-text-secondary mb-4">محصول یافت نشد</p>
                <Link href="/custom-products" className="btn btn-primary">بازگشت</Link>
            </div>
        )
    }

    return (
        <section className="container py-6">
            <div className="flex items-center gap-2 text-sm text-text-secondary mb-4">
                <Link href="/custom-products" className="hover:text-primary transition-colors">محصولات اختصاصی</Link>
                <ChevronLeft size={14} />
                <span className="text-text-primary">{product.name}</span>
            </div>

            <div className="mb-6">
                <h1 className="text-xl md:text-2xl font-bold text-text-primary">{product.name}</h1>
                {product.description && (
                    <p className="text-sm text-text-secondary mt-1 max-w-2xl">{product.description}</p>
                )}
            </div>

            <ConfiguratorPage product={product} />
        </section>
    )
}

export default page
