'use client'
import React from 'react'
import { Formik, Form } from 'formik'
import { useCategoryValue, useCategoryValueMutations, useCategoryAttributes } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import NumberField from '@/components/forms/NumberField'
import SelectField from '@/components/forms/SelectField'
import Link from 'next/link'

const EditCategoryValuePage = ({ params }) => {
    const { id } = React.use(params)
    const { data: categoryValue, isLoading } = useCategoryValue(id)
    const { updateCategoryValue } = useCategoryValueMutations()
    const { data: attributes = [] } = useCategoryAttributes()

    const attributeOptions = attributes.map(a => ({ value: a.id, label: a.name }))
    const statusOptions = [
        { value: 1, label: 'فعال' },
        { value: 0, label: 'غیرفعال' },
    ]

    if (isLoading) return <div className="animate-pulse p-8 space-y-4"><div className="h-8 bg-slate-100 rounded w-1/3" /><div className="h-64 bg-slate-50 rounded-2xl" /></div>
    if (!categoryValue) return <div className="text-center py-12 text-text-secondary">مقدار یافت نشد</div>

    return (
        <Formik
            initialValues={{
                value: categoryValue.value || '',
                price: categoryValue.price ?? '',
                category_attribute_id: categoryValue.categoryAttribute?.id || '',
                status: categoryValue.status ?? 1,
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateCategoryValue({ id, data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="ویرایش مقدار" subtitle={`ویرایش "${categoryValue.value}"`}>
                    <FormSection title="اطلاعات مقدار">
                        <FormGrid cols={2}>
                            <TextField name="value" label="مقدار" required placeholder="مثال: قرمز" />
                            <NumberField name="price" label="هزینه" min={0} placeholder="۰" />
                        </FormGrid>
                        <FormGrid cols={2}>
                            <SelectField name="category_attribute_id" label="ویژگی" options={attributeOptions} placeholder="انتخاب ویژگی" required />
                            <SelectField name="status" label="وضعیت" options={statusOptions} placeholder="انتخاب وضعیت" />
                        </FormGrid>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category-value" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">بروزرسانی</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditCategoryValuePage
