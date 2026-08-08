'use client'

import { usePages, usePageMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import EditLink from '@/common/other/EditLink'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Plus } from 'lucide-react'

export default function PageList() {
    const { data, isLoading } = usePages()
    const { deletePage } = usePageMutations()
    const pages = data?.data || []

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت صفحات</h1>
                <Link href="/admin/pages/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>صفحه جدید</span>
                </Link>
            </div>

            <Table headers={['#', 'عنوان', 'اسلاگ', 'وضعیت', '']}>
                {pages.map(page => (
                    <tr key={page.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{page.id}</td>
                        <td className="px-3 py-3 font-medium text-sm">{page.title}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{page.slug}</td>
                        <td className="px-3 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${Number(page.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {Number(page.status) === 1 ? 'فعال' : 'غیرفعال'}
                            </span>
                        </td>
                        <td className="px-3 py-3">
                            <div className="flex gap-2">
                                <EditLink href="/admin/pages/edit" id={page.id} />
                                <ConfirmAllert
                                    title="حذف صفحه"
                                    helper={`آیا از حذف صفحه "${page.title}" مطمئن هستید؟`}
                                    onConfirm={() => deletePage({ id: page.id })}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>
        </div>
    )
}