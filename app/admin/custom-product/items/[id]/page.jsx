'use client'
import React from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2, Settings, Sliders, Save } from 'lucide-react'
import { useCustomProduct, useCustomProductItemMutations, useCategories } from '@/hooks/admin'
import { useState } from 'react'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'

const ItemForm = ({ productId, categories, onCancel }) => {
    const { createItem } = useCustomProductItemMutations()
    const [name, setName] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [isRequired, setIsRequired] = useState(true)
    const [minQty, setMinQty] = useState(1)
    const [maxQty, setMaxQty] = useState(1)
    const [sort, setSort] = useState(1)
    const [loading, setLoading] = useState(false)

    const catList = categories?.data || categories || []
    const catOptions = Array.isArray(catList) ? catList : []

    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        try {
            await createItem({
                productId: Number(productId),
                data: { name, category_id: categoryId ? parseInt(categoryId) : null, is_required: isRequired, min_qty: minQty, max_qty: maxQty, sort },
                setErrors: () => {},
            })
            setName('')
            onCancel?.()
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-text-primary">آیتم جدید</h3>
            <div className="grid lg:grid-cols-4 gap-3">
                <div>
                    <label className="label text-xs">نام آیتم</label>
                    <input className="input w-full" value={name} onChange={e => setName(e.target.value)} required placeholder="لحاف" />
                </div>
                <div>
                    <label className="label text-xs">دسته‌بندی</label>
                    <select className="input w-full" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                        <option value="">انتخاب دسته</option>
                        {catOptions.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="label text-xs">حداقل</label>
                        <input type="number" min={1} className="input w-full" value={minQty} onChange={e => setMinQty(parseInt(e.target.value) || 1)} />
                    </div>
                    <div>
                        <label className="label text-xs">حداکثر</label>
                        <input type="number" min={1} className="input w-full" value={maxQty} onChange={e => setMaxQty(parseInt(e.target.value) || 1)} />
                    </div>
                </div>
                <div>
                    <label className="label text-xs">ترتیب</label>
                    <input type="number" min={1} className="input w-full" value={sort} onChange={e => setSort(parseInt(e.target.value) || 1)} />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <input type="checkbox" id="item-required" checked={isRequired} onChange={e => setIsRequired(e.target.checked)} className="rounded border-slate-300" />
                    <label htmlFor="item-required" className="text-sm text-text-secondary">اجباری</label>
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={onCancel} className="btn btn-outline text-sm">انصراف</button>
                    <button type="submit" disabled={loading} className="btn btn-primary text-sm">
                        <Save size={14} />
                        {loading ? '...' : 'ذخیره'}
                    </button>
                </div>
            </div>
        </form>
    )
}

const ItemsPage = ({ params }) => {
    const { id } = React.use(params)
    const { data: productData, isLoading } = useCustomProduct(id)
    const { deleteItem } = useCustomProductItemMutations()
    const { data: categories } = useCategories()
    const [showForm, setShowForm] = useState(false)

    if (isLoading) return <div className="animate-pulse p-8">...</div>
    if (!productData) return <div>محصول یافت نشد</div>

    const product = productData.data || productData
    const items = product.items || []

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                        <Link href="/admin/custom-product" className="hover:text-primary transition-colors">محصولات اختصاصی</Link>
                        <span>/</span>
                    </div>
                    <h1 className="text-lg font-semibold text-text-primary">{product.name}</h1>
                </div>
                <Link href={`/admin/custom-product/edit/${id}`} className="btn btn-outline text-sm">ویرایش محصول</Link>
            </div>

            <div className="flex items-center justify-between">
                <p className="text-sm text-text-secondary">{items.length} آیتم</p>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary text-sm">
                    <Plus size={14} />
                    آیتم جدید
                </button>
            </div>

            {showForm && <ItemForm productId={id} categories={categories} onCancel={() => setShowForm(false)} />}

            <Table headers={['#', 'نام', 'دسته', 'اجباری', 'تعداد', 'ترتیب', 'ویژگی‌ها', 'عملیات']}>
                {items.map(item => (
                    <tr key={item.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{item.id}</td>
                        <td className="px-3 py-3 font-medium text-text-primary">{item.name}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{item.category?.name || '-'}</td>
                        <td className="px-3 py-3 text-sm">
                            {item.is_required ? (
                                <span className="text-green-600 text-xs bg-green-50 px-2 py-0.5 rounded-full">اجباری</span>
                            ) : (
                                <span className="text-slate-400 text-xs bg-slate-50 px-2 py-0.5 rounded-full">اختیاری</span>
                            )}
                        </td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{item.min_qty} - {item.max_qty}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{item.sort}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{item.attributes?.length || item.attributes_count || 0} ویژگی</td>
                        <td className="px-3 py-3">
                            <div className="flex items-center gap-1">
                                <Link href={`/admin/custom-product/${id}/items/${item.id}/rules`}
                                    className="icon-btn hover:text-purple-600 hover:bg-purple-50" title="قوانین">
                                    <Settings size={16} />
                                </Link>
                                <Link href={`/admin/custom-product/${id}/items/${item.id}/config`}
                                    className="icon-btn hover:text-amber-600 hover:bg-amber-50" title="تنظیمات محاسبه">
                                    <Sliders size={16} />
                                </Link>
                                <ConfirmAllert title="حذف آیتم" helper={`آیا از حذف "${item.name}" مطمئن هستید؟`}
                                    onConfirm={() => deleteItem({ productId: Number(id), itemId: item.id })} />
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>

            {items.length === 0 && !showForm && (
                <div className="text-center py-12 text-text-secondary">آیتمی برای این محصول تعریف نشده است.</div>
            )}
        </div>
    )
}

export default ItemsPage
