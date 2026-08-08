'use client'

import { useCustomProductMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil, Layers } from 'lucide-react'

export default function CustomProductClientList({ items }) {
    const { deleteCustomProduct } = useCustomProductMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'نام', 'وضعیت', '']}>
            {items.map(product => (
                <tr key={product.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{product.id}</td>
                    <td className="px-3 py-3">
                        <p className="font-medium text-sm text-text-primary">{product.name}</p>
                        {product.description && (
                            <p className="text-xs text-text-secondary">{product.description}</p>
                        )}
                    </td>
                    <td className="px-3 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${Number(product.status) === 1 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {Number(product.status) === 1 ? 'فعال' : 'غیرفعال'}
                        </span>
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/custom-product/${product.id}/items`}
                                className="icon-btn hover:text-purple-600 hover:bg-purple-50"
                                title="مدیریت آیتم‌ها"
                            >
                                <Layers size={16} />
                            </Link>
                            <Link
                                href={`/admin/custom-product/edit/${product.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف محصول اختصاصی"
                                helper={`آیا از حذف ${product.name} مطمئن هستید؟`}
                                onConfirm={() => deleteCustomProduct({ id: product.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
