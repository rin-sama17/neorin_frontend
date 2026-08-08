'use client'

import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'
import { converterToJalali } from '@/utility'

export default function FabricList({ fabrics, onDelete }) {
    const statusLabel = status => {
        if (status === 'active' || status === 1) return { text: 'فعال', color: 'bg-green-50 text-green-700' }
        return { text: 'غیرفعال', color: 'bg-red-50 text-red-700' }
    }

    if (!fabrics?.length) return <Table headers={['#', 'نام پارچه', 'وضعیت', 'تاریخ', '']} />

    return (
        <Table headers={['#', 'نام پارچه', 'وضعیت', 'تاریخ', '']}>
            {fabrics.map(fabric => (
                <tr key={fabric.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{fabric.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{fabric.name}</p>
                        {fabric.description && (
                            <p className="text-xs text-text-secondary">{fabric.description}</p>
                        )}
                    </td>
                    <td className="px-3 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${statusLabel(fabric.status).color}`}>
                            {statusLabel(fabric.status).text}
                        </span>
                    </td>
                    <td className="px-3 py-3 text-text-secondary">{converterToJalali(fabric.created_at)}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/fabric/edit/${fabric.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف پارچه"
                                helper={`آیا از حذف ${fabric.name} مطمئن هستید؟`}
                                onConfirm={() => onDelete(fabric.id)}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
