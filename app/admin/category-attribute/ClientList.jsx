'use client'

import { useCategoryAttributeMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function AttributeClientList({ items }) {
    const { deleteAttribute } = useCategoryAttributeMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'نوع', 'دسته‌بندی', '']} />

    return (
        <Table headers={['#', 'نام', 'نوع', 'دسته‌بندی', '']}>
            {items.map(attr => (
                <tr key={attr.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{attr.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{attr.name}</p>
                    </td>
                    <td className="px-3 py-3">
                        <span className="px-2 py-1 rounded-full text-xs bg-slate-100 text-slate-700">
                            {attr.type || attr.input_type || '-'}
                        </span>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-secondary">{attr.category?.name || '-'}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link href={`/admin/category-attribute/edit/${attr.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف ویژگی"
                                helper={`آیا از حذف ${attr.name} مطمئن هستید؟`}
                                onConfirm={() => deleteAttribute({ id: attr.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
