import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getCustomProducts } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let products = []
    try {
        const data = await getCustomProducts()
        products = data?.data || data || []
    } catch (e) {
        products = []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-text-primary">محصولات اختصاصی</h1>
                    <p className="text-sm text-text-secondary mt-1">مدیریت محصولات قابل سفارشی‌سازی</p>
                </div>
                <Link href="/admin/custom-product/create" className="btn btn-primary">
                    <Plus size={16} />
                    <span>محصول جدید</span>
                </Link>
            </div>
            <ClientList items={products} />
        </div>
    )
}

export default Page