import { getUsers } from '@/admin/services'
import ClientList from './ClientList'

const Page = async () => {
    let users = []
    try {
        const data = await getUsers()
        users = data?.data || []
    } catch (e) {
        users = []
    }

    return (
        <div className="w-full">
            <div className="p-4">
                <h1 className="text-xl mb-4 text-text-primary">مدیریت کاربران</h1>
                <ClientList items={users} />
            </div>
        </div>
    )
}

export default Page