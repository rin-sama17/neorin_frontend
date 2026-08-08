'use client'

import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function SizeList({ sizes, onDelete }) {
    if (!sizes?.length) return <Table headers={['#', 'نام', '']} />

    return (
        <Table headers={['#', 'نام', '']}>
            {sizes.map(size => (
                <tr key={size.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{size.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{size.name}</p>
                        {size.product && (
                            <p className="text-xs text-text-secondary">{size.product.title}</p>
                        )}
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/size/edit/${size.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف سایز"
                                helper={`آیا از حذف سایز ${size.name} مطمئن هستید؟`}
                                onConfirm={() => onDelete(size.id)}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
