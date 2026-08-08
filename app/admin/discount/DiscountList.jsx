'use client'

import { useDiscounts, useDiscountMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import EditLink from '@/common/other/EditLink'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Plus } from 'lucide-react'

export default function DiscountListPage() {
    const { data, isLoading } = useDiscounts()
    const { deleteDiscount } = useDiscountMutations()
    const discounts = data?.data || []

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold text-text-primary">مدیریت تخفیف‌ها</h1>
                <Link href="/admin/discount/create" className="btn btn-secondary">
                    <Plus size={16} />
                    <span>تخفیف جدید</span>
                </Link>
            </div>

            <Table headers={['#', 'نام', 'درصد', 'نوع', 'حداکثر', 'حداقل', 'شروع', 'پایان', 'وضعیت', '']}>
                {discounts.map(discount => (
                    <tr key={discount.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{discount.id}</td>
                        <td className="px-3 py-3 font-medium">{discount.name}</td>
                        <td className="px-3 py-3">{discount.percent}{discount.type === 'percent' ? '%' : ' تومان'}</td>
                        <td className="px-3 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${discount.type === 'percent' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                {discount.type === 'percent' ? 'درصدی' : 'ثابت'}
                            </span>
                        </td>
                        <td className="px-3 py-3">{discount.max_amount?.toLocaleString() || '-'}</td>
                        <td className="px-3 py-3">{discount.min_amount?.toLocaleString() || '-'}</td>
                        <td className="px-3 py-3 text-gray-500 text-sm">{discount.starts_at}</td>
                        <td className="px-3 py-3 text-gray-500 text-sm">{discount.expires_at}</td>
                        <td className="px-3 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${Number(discount.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {Number(discount.status) === 1 ? 'فعال' : 'غیرفعال'}
                            </span>
                        </td>
                        <td className="px-3 py-3">
                            <div className="flex gap-2">
                                <EditLink href="/admin/discount/edit" id={discount.id} />
                                <ConfirmAllert
                                    title="حذف تخفیف"
                                    helper={`آیا از حذف تخفیف "${discount.name}" مطمئن هستید؟`}
                                    onConfirm={() => deleteDiscount({ id: discount.id })}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>
        </div>
    )
}