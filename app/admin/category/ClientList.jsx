'use client'

import { useCategoryMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function CategoryClientList({ items }) {
    const { deleteCategory } = useCategoryMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'اسلاگ', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'نام', 'اسلاگ', 'وضعیت', '']}>
            {items.map(cat => (
                <tr key={cat.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{cat.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{cat.name}</p>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-secondary">{cat.slug || '-'}</td>
                    <td className="px-3 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${Number(cat.status) === 1 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {Number(cat.status) === 1 ? 'فعال' : 'غیرفعال'}
                        </span>
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link href={`/admin/category/edit/${cat.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف دسته‌بندی"
                                helper={`آیا از حذف ${cat.name} مطمئن هستید؟`}
                                onConfirm={() => deleteCategory({ id: cat.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
