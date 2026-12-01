export const dynamic = 'force-dynamic';
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { getRoles } from '../services'
import ClientList from './ClientList'

const Page = async () => {
    let roles = []
    try {
        const data = await getRoles()
        roles = data?.data || []
    } catch (e) {
        roles = []
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-semibold text-text-primary">مدیریت نقش‌ها</h1>
                    <p className="text-sm text-text-secondary mt-1">مدیریت نقش‌ها و دسترسی‌های کاربران</p>
                </div>
                <Link href="/admin/roles/create" className="btn btn-primary">
                    <Plus size={16} />
                    <span>نقش جدید</span>
                </Link>
            </div>
            <ClientList items={roles} />
        </div>
    )
}

export default Page
