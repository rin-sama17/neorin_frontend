import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getColors } from '@/admin/services'
import ColorList from './ColorList'

const Page = async () => {
    let colors = []
    try {
        const data = await getColors()
        colors = data?.data || []
    } catch (e) {
        colors = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت رنگ‌ها</h1>
                <Link href="/admin/color/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>رنگ جدید</span>
                </Link>
            </div>
            <ColorList items={colors} />
        </div>
    )
}

export default Page