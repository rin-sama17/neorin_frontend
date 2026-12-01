'use client'

import { useRoleMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function RoleClientList({ items }) {
    const { deleteRole } = useRoleMutations()

    if (!items?.length)
        return <Table headers={['#', 'نام', 'نامک', 'دسترسی‌ها', '']} />

    return (
        <Table headers={['#', 'نام', 'نامک', 'دسترسی‌ها', '']}>
            {items.map(role => (
                <tr key={role.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{role.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">
                            {role.name}
                            {role.slug === 'super-admin' && (
                                <span className="mr-2 text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">
                                    سوپر ادمین
                                </span>
                            )}
                        </p>
                    </td>
                    <td className="px-3 py-3">
                        <code className="text-sm bg-slate-100 px-2 py-1 rounded text-text-secondary">
                            {role.slug}
                        </code>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-secondary">
                        {role.permissions?.length || 0} دسترسی
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/roles/edit/${role.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                                title="ویرایش"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف نقش"
                                helper={`آیا از حذف نقش "${role.name}" مطمئن هستید؟`}
                                onConfirm={() => deleteRole({ id: role.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
