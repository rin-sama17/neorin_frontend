import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getCalculationProfiles } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let profiles = []
    try {
        const data = await getCalculationProfiles()
        profiles = data?.data || data || []
    } catch (e) {
        profiles = []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-text-primary">پروفایل‌های محاسبه</h1>
                    <p className="text-sm text-text-secondary mt-1">مدیریت پروفایل‌های محاسبه قیمت</p>
                </div>
                <Link href="/admin/calculation-profile/create" className="btn btn-primary">
                    <Plus size={16} />
                    پروفایل جدید
                </Link>
            </div>
            <ClientList items={profiles} />
        </div>
    )
}

export default Page