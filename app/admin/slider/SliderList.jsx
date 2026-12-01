'use client'

import { useSliders, useSliderMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import EditLink from '@/common/other/EditLink'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Plus } from 'lucide-react'

export default function SliderList() {
    const { data, isLoading } = useSliders()
    const { deleteSlider } = useSliderMutations()
    const sliders = data?.data || []

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت اسلایدرها</h1>
                <Link href="/admin/slider/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>اسلایدر جدید</span>
                </Link>
            </div>

            <Table headers={['#', 'عنوان', 'لینک', 'وضعیت', 'ترتیب', '']}>
                {sliders.map(slider => (
                    <tr key={slider.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{slider.id}</td>
                        <td className="px-3 py-3 font-medium text-sm">{slider.title || '-'}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary max-w-40 truncate">{slider.link || '-'}</td>
                        <td className="px-3 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${Number(slider.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {Number(slider.status) === 1 ? 'فعال' : 'غیرفعال'}
                            </span>
                        </td>
                        <td className="px-3 py-3 text-sm">{slider.sort ?? '-'}</td>
                        <td className="px-3 py-3">
                            <div className="flex gap-2">
                                <EditLink href="/admin/slider/edit" id={slider.id} />
                                <ConfirmAllert
                                    title="حذف اسلایدر"
                                    helper={`آیا از حذف اسلایدر "${slider.title || ''}" مطمئن هستید؟`}
                                    onConfirm={() => deleteSlider({ id: slider.id })}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>
        </div>
    )
}