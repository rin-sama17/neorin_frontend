import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getCategoryValues } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let values = []
    try {
        const data = await getCategoryValues()
        values = data?.data || data || []
    } catch (e) {
        values = []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-text-primary">مدیریت مقادیر ویژگی‌ها</h1>
                    <p className="text-sm text-text-secondary mt-1">مدیریت مقادیر ویژگی‌های دسته‌بندی‌ها</p>
                </div>
                <Link href="/admin/category-value/create" className="btn btn-primary">
                    <Plus size={16} />
                    <span>مقدار جدید</span>
                </Link>
            </div>
            <ClientList items={values} />
        </div>
    )
}

export default Page