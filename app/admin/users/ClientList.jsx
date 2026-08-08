'use client'

import { useUserMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function UserClientList({ items }) {
    const { deleteUser } = useUserMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'موبایل', 'ایمیل', 'نقش', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'نام', 'موبایل', 'ایمیل', 'نقش', 'وضعیت', '']}>
            {items.map(user => (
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
                            <Link href={`/admin/users/edit/${user.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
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
    )
}
