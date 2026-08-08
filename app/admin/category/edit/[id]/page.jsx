'use client'
import React from 'react'
import { Formik, Form } from 'formik'
import { useCategory, useCategoryMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SortField from '@/components/forms/SortField'
import Link from 'next/link'

const EditCategoryPage = ({ params }) => {
    const { id } = React.use(params)
    const { data: category, isLoading } = useCategory(id)
    const { updateCategory } = useCategoryMutations()

    if (isLoading) return <div className="animate-pulse p-8 space-y-4"><div className="h-8 bg-slate-100 rounded w-1/3" /><div className="h-64 bg-slate-50 rounded-2xl" /></div>
    if (!category) return <div className="text-center py-12 text-text-secondary">دسته‌بندی یافت نشد</div>

    return (
        <Formik
            initialValues={{
                name: category.name || '',
                description: category.description || '',
                sort: category.sort || 0,
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateCategory({ id, data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="ویرایش دسته‌بندی" subtitle={`ویرایش "${category.name}"`}>
                    <FormSection title="اطلاعات دسته‌بندی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام دسته‌بندی" required />
                            <SortField name="sort" label="ترتیب" />
                        </FormGrid>
                        <div className="mt-4">
                            <TextareaField name="description" label="توضیحات" rows={3} />
                        </div>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">بروزرسانی</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditCategoryPage
