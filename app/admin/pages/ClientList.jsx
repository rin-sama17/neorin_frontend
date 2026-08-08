'use client'

import { usePageMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function PagesClientList({ items }) {
    const { deletePage } = usePageMutations()

    if (!items?.length) return <Table headers={['#', 'عنوان', 'اسلاگ', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'عنوان', 'اسلاگ', 'وضعیت', '']}>
            {items.map(page => (
                <tr key={page.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{page.id}</td>
                    <td className="px-3 py-3 font-medium text-sm">{page.title || '-'}</td>
                    <td className="px-3 py-3 text-sm text-text-secondary">{page.slug || '-'}</td>
                    <td className="px-3 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${Number(page.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {Number(page.status) === 1 ? 'فعال' : 'غیرفعال'}
                        </span>
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex gap-2">
                            <Link href={`/admin/pages/edit/${page.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف صفحه"
                                helper={`آیا از حذف "${page.title}" مطمئن هستید؟`}
                                onConfirm={() => deletePage({ id: page.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
