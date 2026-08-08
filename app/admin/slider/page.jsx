import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getSliders } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let sliders = []
    try {
        const data = await getSliders()
        sliders = data?.data || []
    } catch (e) {
        sliders = []
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت اسلایدرها</h1>
                <Link href="/admin/slider/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>اسلایدر جدید</span>
                </Link>
            </div>
            <ClientList items={sliders} />
        </div>
    )
}

export default Page