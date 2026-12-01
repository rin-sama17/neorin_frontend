'use client'

import { useSliderMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil } from 'lucide-react'

export default function SliderClientList({ items }) {
    const { deleteSlider } = useSliderMutations()

    if (!items?.length) return <Table headers={['#', 'عنوان', 'لینک', 'وضعیت', 'ترتیب', '']} />

    return (
        <Table headers={['#', 'عنوان', 'لینک', 'وضعیت', 'ترتیب', '']}>
            {items.map(slider => (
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
                            <Link href={`/admin/slider/edit/${slider.id}`} className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <Pencil size={16} />
                            </Link>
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
    )
}
