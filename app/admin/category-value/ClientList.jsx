'use client'

import { useCategoryValueMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function CategoryValueClientList({ items }) {
    const { deleteCategoryValue } = useCategoryValueMutations()

    if (!items?.length) return <Table headers={['#', 'مقدار', 'ویژگی', '']} />

    return (
        <Table headers={['#', 'مقدار', 'ویژگی', '']}>
            {items.map(val => (
                <tr key={val.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{val.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{val.value}</p>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-secondary">{val.attribute?.name || '-'}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link href={`/admin/category-value/edit/${val.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف مقدار"
                                helper={`آیا از حذف ${val.value} مطمئن هستید؟`}
                                onConfirm={() => deleteCategoryValue({ id: val.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
