'use client'
import { Formik, Form } from 'formik'
import { useState } from 'react'
import React from 'react'
import { useCustomProduct, useCustomProductMutations, useCategories } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import Link from 'next/link'
import { Plus, Trash2 } from 'lucide-react'

const EditCustomProductPage = ({ params }) => {
    const { id } = React.use(params)
    const { data: product, isLoading } = useCustomProduct(id)
    const { updateCustomProduct } = useCustomProductMutations()
    const { data: categories = [] } = useCategories()

    const [items, setItems] = useState(null)

    const catOptions = Array.isArray(categories)
        ? categories.map(c => ({ value: c.id, label: c.name }))
        : (categories?.data || []).map(c => ({ value: c.id, label: c.name }))

    if (isLoading) return <div className="animate-pulse p-8">...</div>
    if (!product) return <div>محصول یافت نشد</div>

    const productData = product.data || product

    if (!items) {
        setItems(productData.items?.length
            ? productData.items.map(i => ({
                name: i.name,
                category_id: i.category?.id || i.category_id || '',
                is_required: i.is_required,
                min_qty: i.min_qty,
                max_qty: i.max_qty,
                sort: i.sort,
            }))
            : [{ name: '', category_id: '', is_required: true, min_qty: 1, max_qty: 1, sort: 1 }]
        )
    }

    const addItem = () => {
        setItems([...items, { name: '', category_id: '', is_required: true, min_qty: 1, max_qty: 1, sort: items.length + 1 }])
    }

    const removeItem = index => {
        if (items.length <= 1) return
        setItems(items.filter((_, i) => i !== index))
    }

    const updateItem = (index, field, value) => {
        const updated = [...items]
        updated[index] = { ...updated[index], [field]: value }
        setItems(updated)
    }

    return (
        <Formik
            initialValues={{
                name: productData.name || '',
                slug: productData.slug || '',
                description: productData.description || '',
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateCustomProduct({
                        id: Number(id),
                        data: { ...values, items },
                        setErrors,
                    })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="ویرایش محصول اختصاصی" subtitle={`ویرایش "${productData.name}"`}>
                    <FormSection title="اطلاعات اصلی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام محصول" required />
                            <TextField name="slug" label="نامک" required />
                        </FormGrid>
                        <div className="mt-4">
                            <TextareaField name="description" label="توضیحات" rows={3} />
                        </div>
                    </FormSection>

                    <FormSection title="آیتم‌های محصول">
                        <div className="space-y-4">
                            {(items || []).map((item, idx) => (
                                <div key={idx} className="border border-slate-200 rounded-xl p-4 relative">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-medium text-text-secondary bg-slate-100 px-2 py-0.5 rounded">آیتم {idx + 1}</span>
                                        {items.length > 1 && (
                                            <button type="button" onClick={() => removeItem(idx)}
                                                className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 size={14} />
                                            </button>
                                        )}
                                    </div>
                                    <FormGrid cols={4}>
                                        <div>
                                            <label className="label text-xs">نام آیتم</label>
                                            <input className="input w-full" value={item.name}
                                                onChange={e => updateItem(idx, 'name', e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="label text-xs">دسته‌بندی</label>
                                            <select className="input w-full" value={item.category_id}
                                                onChange={e => updateItem(idx, 'category_id', e.target.value)}>
                                                <option value="">انتخاب دسته</option>
                                                {catOptions.map(cat => (
                                                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div>
                                                <label className="label text-xs">حداقل</label>
                                                <input type="number" min={1} className="input w-full" value={item.min_qty}
                                                    onChange={e => updateItem(idx, 'min_qty', parseInt(e.target.value) || 1)} />
                                            </div>
                                            <div>
                                                <label className="label text-xs">حداکثر</label>
                                                <input type="number" min={1} className="input w-full" value={item.max_qty}
                                                    onChange={e => updateItem(idx, 'max_qty', parseInt(e.target.value) || 1)} />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="label text-xs">ترتیب</label>
                                            <input type="number" min={1} className="input w-full" value={item.sort}
                                                onChange={e => updateItem(idx, 'sort', parseInt(e.target.value) || 1)} />
                                        </div>
                                    </FormGrid>
                                    <div className="mt-2 flex items-center gap-2">
                                        <input type="checkbox" id={`req-${idx}`} checked={item.is_required}
                                            onChange={e => updateItem(idx, 'is_required', e.target.checked)}
                                            className="rounded border-slate-300" />
                                        <label htmlFor={`req-${idx}`} className="text-xs text-text-secondary">اجباری</label>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={addItem} className="btn btn-outline text-sm mt-4">
                            <Plus size={14} />
                            افزودن آیتم
                        </button>
                    </FormSection>

                    <FormActions>
                        <Link href="/admin/custom-product" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">بروزرسانی</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditCustomProductPage
