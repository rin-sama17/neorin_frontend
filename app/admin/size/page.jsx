import Link from 'next/link'
import { Plus, X } from 'lucide-react'
import { getSizes } from '@/admin/services'
import SizeList from './SizeList'

const Page = async () => {
    let sizes = []
    try {
        const data = await getSizes()
        sizes = data?.data || []
    } catch (e) {
        sizes = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت سایزها</h1>
                <Link href="/admin/size/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>سایز جدید</span>
                </Link>
            </div>
            <SizeList items={sizes} />
        </div>
    )
}

export default Page