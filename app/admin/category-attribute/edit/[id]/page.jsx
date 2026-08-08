'use client'
import React from 'react'
import { Formik, Form } from 'formik'
import { useCategoryAttribute, useCategoryAttributeMutations, useCategories } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import Link from 'next/link'

const EditAttributePage = ({ params }) => {
    const { id } = React.use(params)
    const { data: attribute, isLoading } = useCategoryAttribute(id)
    const { updateAttribute } = useCategoryAttributeMutations()
    const { data: categories = [] } = useCategories()

    const categoryOptions = categories.map(c => ({ value: c.id, label: c.name }))
    const typeOptions = [
        { value: 0, label: 'انتخاب ادمین' },
        { value: 1, label: 'انتخاب کاربر' },
    ]
    const statusOptions = [
        { value: 1, label: 'فعال' },
        { value: 0, label: 'غیرفعال' },
    ]

    if (isLoading) return <div className="animate-pulse p-8 space-y-4"><div className="h-8 bg-slate-100 rounded w-1/3" /><div className="h-64 bg-slate-50 rounded-2xl" /></div>
    if (!attribute) return <div className="text-center py-12 text-text-secondary">ویژگی یافت نشد</div>

    return (
        <Formik
            initialValues={{
                name: attribute.name || '',
                unit: attribute.unit || '',
                category_id: attribute.category?.id || '',
                type: attribute.type ?? '',
                status: attribute.status ?? 1,
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateAttribute({ id, data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="ویرایش ویژگی" subtitle={`ویرایش "${attribute.name}"`}>
                    <FormSection title="اطلاعات ویژگی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام ویژگی" required />
                            <TextField name="unit" label="واحد" placeholder="متر، کیلوگرم..." />
                        </FormGrid>
                        <FormGrid cols={3}>
                            <SelectField name="category_id" label="دسته‌بندی" options={categoryOptions} placeholder="انتخاب دسته‌بندی" required />
                            <SelectField name="type" label="نوع" options={typeOptions} placeholder="انتخاب نوع" required />
                            <SelectField name="status" label="وضعیت" options={statusOptions} placeholder="انتخاب وضعیت" />
                        </FormGrid>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category-attribute" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">بروزرسانی</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditAttributePage
