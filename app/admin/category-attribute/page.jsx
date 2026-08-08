import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getAttributes } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let attributes = []
    try {
        const data = await getAttributes()
        attributes = data?.data || data || []
    } catch (e) {
        attributes = []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-text-primary">مدیریت ویژگی‌ها</h1>
                    <p className="text-sm text-text-secondary mt-1">مدیریت ویژگی‌های دسته‌بندی‌ها</p>
                </div>
                <Link href="/admin/category-attribute/create" className="btn btn-primary">
                    <Plus size={16} />
                    <span>ویژگی جدید</span>
                </Link>
            </div>
            <ClientList items={attributes} />
        </div>
    )
}

export default Page