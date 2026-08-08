import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getFabrics } from '@/admin/services'
import FabricList from './FabricList'

const Page = async () => {
    let fabrics = []
    try {
        const data = await getFabrics()
        fabrics = data?.data || []
    } catch (e) {
        fabrics = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت پارچه‌ها</h1>
                <Link href="/admin/fabric/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>پارچه جدید</span>
                </Link>
            </div>
            <FabricList items={fabrics} />
        </div>
    )
}

export default Page