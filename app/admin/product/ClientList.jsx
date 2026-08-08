'use client'

import { useProductMutations } from '@/hooks/admin'
import Link from 'next/link'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Pencil, Image as ImageIcon } from 'lucide-react'

export default function ProductClientList({ items }) {
    const { deleteProduct } = useProductMutations()

    if (!items?.length) return <Table headers={['#', 'نام', 'قیمت', 'دسته‌بندی', 'وضعیت', '']} />

    return (
        <Table headers={['#', 'نام', 'قیمت', 'دسته‌بندی', 'وضعیت', '']}>
            {items.map(product => (
                <tr key={product.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{product.id}</td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                            {product.thumbnail || product.main_image ? (
                                <img
                                    src={product.thumbnail || product.main_image}
                                    alt={product.title || product.name}
                                    className="w-10 h-10 rounded-lg object-cover border border-slate-100"
                                />
                            ) : (
                                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                                    <ImageIcon size={16} className="text-slate-400" />
                                </div>
                            )}
                            <div>
                                <p className="font-medium text-sm text-text-primary">{product.title || product.name}</p>
                            </div>
                        </div>
                    </td>
                    <td className="px-3 py-3">
                        <span className="price">{product.price?.toLocaleString()}</span>
                        <span className="text-xs text-text-secondary mr-1">تومان</span>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-secondary">{product.category?.name || '-'}</td>
                    <td className="px-3 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${Number(product.status) === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {Number(product.status) === 1 ? 'فعال' : 'غیرفعال'}
                        </span>
                    </td>
                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/product/gallery/${product.id}`}
                                className="icon-btn hover:text-purple-600 hover:bg-purple-50"
                                title="گالری تصاویر"
                            >
                                <ImageIcon size={16} />
                            </Link>
                            <Link
                                href={`/admin/product/edit/${product.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                            >
                                <Pencil size={16} />
                            </Link>
                            <ConfirmAllert
                                title="حذف محصول"
                                helper={`آیا از حذف ${product.title || product.name} مطمئن هستید؟`}
                                onConfirm={() => deleteProduct({ id: product.id })}
                            />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
