import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getPages } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let pages = []
    try {
        const data = await getPages()
        pages = data?.data || []
    } catch (e) {
        pages = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت صفحات</h1>
                <Link href="/admin/pages/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>صفحه جدید</span>
                </Link>
            </div>
            <ClientList items={pages} />
        </div>
    )
}

export default Page