'use client'

import { useCalculationProfileMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil, Calculator } from 'lucide-react'

export default function CalculationProfileClientList({ items }) {
    const { deleteProfile } = useCalculationProfileMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'نام', 'وضعیت', '']}>
            {items.map(profile => (
                <tr key={profile.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{profile.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{profile.name}</p>
                        {profile.description && (
                            <p className="text-xs text-text-secondary">{profile.description}</p>
                        )}
                    </td>
                    <td className="px-3 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${Number(profile.status) === 1 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {Number(profile.status) === 1 ? 'فعال' : 'غیرفعال'}
                        </span>
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/calculation-profile/${profile.id}/formulas`}
                                className="icon-btn hover:text-purple-600 hover:bg-purple-50"
                                title="فرمول‌ها"
                            >
                                <Calculator size={16} />
                            </Link>
                            <Link
                                href={`/admin/calculation-profile/edit/${profile.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف پروفایل محاسبه"
                                helper={`آیا از حذف ${profile.name} مطمئن هستید؟`}
                                onConfirm={() => deleteProfile({ id: profile.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
