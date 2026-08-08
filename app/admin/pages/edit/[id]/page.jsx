'use client'

import { use } from 'react'
import { Formik, Form } from 'formik'
import { usePage, usePageMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SlugField from '@/components/forms/SlugField'
import SelectField from '@/components/forms/SelectField'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function EditPagePage({ params }) {
    const { id } = use(params)
    const { data, isLoading } = usePage(id)
    const { updatePage } = usePageMutations()
    const page = data?.data

    if (isLoading) return <div className="p-6 text-center text-text-secondary">در حال بارگذاری...</div>
    if (!page) return <div className="p-6 text-center text-text-secondary">صفحه یافت نشد</div>

    return (
        <Formik
            initialValues={{
                title: page.title || '',
                slug: page.slug || '',
                content: page.content || page.body || '',
                status: String(page.status ?? 1),
            }}
            onSubmit={(values, { setErrors }) => {
                updatePage({
                    id: page.id,
                    data: { ...values, status: Number(values.status) },
                    setErrors,
                })
            }}
        >
            <Form>
                <FormContainer title="ویرایش صفحه" subtitle="مشخصات صفحه را ویرایش کنید">
                    <FormSection title="اطلاعات صفحه">
                        <FormGrid cols={2}>
                            <TextField name="title" label="عنوان صفحه" placeholder="درباره ما" required />
                            <SlugField name="slug" label="اسلاگ" watchField="title" placeholder="about-us" required />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="محتوای صفحه">
                        <TextareaField name="content" label="محتوای صفحه" placeholder="محتوا را وارد کنید..." rows={10} required />
                    </FormSection>

                    <FormSection title="وضعیت">
                        <FormGrid cols={1}>
                            <SelectField
                                name="status"
                                label="وضعیت"
                                options={[
                                    { value: '1', label: 'فعال' },
                                    { value: '0', label: 'غیرفعال' },
                                ]}
                                required
                            />
                        </FormGrid>
                    </FormSection>

                    <FormActions align="left">
                        <Link href="/admin/pages" className="btn btn-outline btn-sm">انصراف</Link>
                        <button type="submit" className="btn btn-primary btn-sm">بروزرسانی صفحه</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}