import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getDiscounts } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let discounts = []
    try {
        const data = await getDiscounts()
        discounts = data?.data || []
    } catch (e) {
        discounts = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت تخفیف‌ها</h1>
                <Link href="/admin/discount/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>تخفیف جدید</span>
                </Link>
            </div>
            <ClientList items={discounts} />
        </div>
    )
}

export default Page