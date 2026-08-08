'use client'

import { useUsers, useUserMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import EditLink from '@/common/other/EditLink'
import ConfirmAllert from '@/common/other/ConfirmAllert'

export default function UserList() {
    const { data, isLoading } = useUsers()
    const { deleteUser } = useUserMutations()
    const users = data?.data || []

    return (
        <div className="w-full">
            <div className="p-4">
                <h1 className="text-xl mb-4 text-text-primary">مدیریت کاربران</h1>

                <Table headers={['#', 'نام', 'موبایل', 'ایمیل', 'نقش', 'وضعیت', '']}>
                    {users.map(user => (
                        <tr key={user.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="px-3 py-3 text-sm">{user.id}</td>
                            <td className="px-3 py-3 font-medium text-sm">{user.name}</td>
                            <td className="px-3 py-3 text-sm text-text-secondary">{user.mobile || '-'}</td>
                            <td className="px-3 py-3 text-sm text-text-secondary">{user.email || '-'}</td>
                            <td className="px-3 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'}`}>
                                    {user.role === 'admin' ? 'ادمین' : 'کاربر'}
                                </span>
                            </td>
                            <td className="px-3 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs ${Number(user.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {Number(user.status) === 1 ? 'فعال' : 'غیرفعال'}
                                </span>
                            </td>
                            <td className="px-3 py-3">
                                <div className="flex gap-2">
                                    <EditLink href="/admin/users/edit" id={user.id} />
                                    <ConfirmAllert
                                        title="حذف کاربر"
                                        helper={`آیا از حذف کاربر "${user.name}" مطمئن هستید؟`}
                                        onConfirm={() => deleteUser({ id: user.id })}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </Table>
            </div>
        </div>
    )
}