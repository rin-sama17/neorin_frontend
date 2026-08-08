'use client'

import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'
import { converterToJalali } from '@/utility'

export default function ColorList({ colors, onDelete }) {
    if (!colors?.length) return <Table headers={['#', 'رنگ', 'تاریخ', '']} />

    return (
        <Table headers={['#', 'رنگ', 'تاریخ', '']}>
            {colors.map(color => (
                <tr key={color.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{color.id}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                            <div
                                className="h-8 w-8 rounded-lg border border-slate-200"
                                style={{ backgroundColor: color.code || color.hex }}
                            />
                            <div>
                                <p className="text-sm font-medium text-text-primary">{color.name}</p>
                                <p className="font-mono text-xs text-text-secondary">
                                    {(color.code || color.hex).toUpperCase()}
                                </p>
                            </div>
                        </div>
                    </td>
                    <td className="px-3 py-3 text-text-secondary">{converterToJalali(color.created_at)}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/color/edit/${color.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف رنگ"
                                helper={`آیا از حذف رنگ ${color.name} مطمئن هستید؟`}
                                onConfirm={() => onDelete(color.id)}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
