'use client'
import { useState } from 'react'
import { Formik, Form, Field } from 'formik'
import { useProductMutations, useCategories, useCategoryAttributes } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import NumberField from '@/components/forms/NumberField'
import TextareaField from '@/components/forms/TextareaField'
import SelectField from '@/components/forms/SelectField'
import StatusField from '@/components/forms/StatusField'
import SlugField from '@/components/forms/SlugField'
import ImageUploader from '@/components/forms/ImageUploader'
import Link from 'next/link'

const CreateProductPage = () => {
    const { createProduct } = useProductMutations()
    const { data: categories = [] } = useCategories()
    const [categoryId, setCategoryId] = useState(null)
    const { data: attributes = [] } = useCategoryAttributes()

    const filteredAttributes = attributes.filter(a => a.category_id === categoryId)

    return (
        <Formik
            initialValues={{
                name: '', slug: '', description: '', price: '', stock: 0,
                category_id: '', status: 'active', image: null,
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    const formData = new FormData()
                    Object.entries(values).forEach(([key, val]) => {
                        if (val !== null && val !== undefined && val !== '') {
                            if (key === 'image' && val instanceof File) {
                                formData.append('image', val)
                            } else {
                                formData.append(key, val)
                            }
                        }
                    })
                    await createProduct({ data: formData, setErrors })
                } catch {}
            }}
        >
            {({ values, setFieldValue }) => (
                <Form>
                    <FormContainer title="محصول جدید" subtitle="ایجاد محصول جدید">
                        <FormSection title="اطلاعات پایه">
                            <FormGrid cols={2}>
                                <TextField name="name" label="نام محصول" required />
                                <SlugField name="slug" label="نامک" watchField="name" required />
                            </FormGrid>
                            <div className="mt-4">
                                <TextareaField name="description" label="توضیحات" rows={4} />
                            </div>
                            <FormGrid cols={3}>
                                <NumberField name="price" label="قیمت (تومان)" required min={0} />
                                <NumberField name="stock" label="موجودی" min={0} />
                                <StatusField name="status" label="وضعیت" />
                            </FormGrid>
                        </FormSection>

                        <FormSection title="دسته‌بندی و ویژگی‌ها">
                            <FormGrid cols={2}>
                                <SelectField
                                    name="category_id"
                                    label="دسته‌بندی"
                                    options={categories.map(c => ({ value: c.id, label: c.name }))}
                                    onChange={val => {
                                        setFieldValue('category_id', val)
                                        setCategoryId(val ? parseInt(val) : null)
                                    }}
                                />
                            </FormGrid>
                            {filteredAttributes.length > 0 && (
                                <div className="mt-4 grid grid-cols-2 gap-4">
                                    {filteredAttributes.map(attr => (
                                        <div key={attr.id}>
                                            <Field name={`attributes.${attr.id}`}>
                                                {({ field }) => (
                                                    <div>
                                                        <label className="label">{attr.name}</label>
                                                        {attr.type === 'select' ? (
                                                            <select {...field} className="input w-full">
                                                                <option value="">انتخاب</option>
                                                                {attr.values?.map(v => (
                                                                    <option key={v.id} value={v.id}>{v.name}</option>
                                                                ))}
                                                            </select>
                                                        ) : (
                                                            <input {...field} className="input w-full" />
                                                        )}
                                                    </div>
                                                )}
                                            </Field>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </FormSection>

                        <FormSection title="تصویر محصول">
                            <ImageUploader name="image" label="تصویر اصلی" />
                        </FormSection>

                        <FormActions>
                            <Link href="/admin/product" className="btn btn-outline">انصراف</Link>
                            <button type="submit" className="btn btn-primary">ذخیره محصول</button>
                        </FormActions>
                    </FormContainer>
                </Form>
            )}
        </Formik>
    )
}

export default CreateProductPage