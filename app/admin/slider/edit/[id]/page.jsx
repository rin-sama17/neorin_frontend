'use client'

import { use } from 'react'
import { Formik, Form } from 'formik'
import { useSlider, useSliderMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SelectField from '@/components/forms/SelectField'
import SortField from '@/components/forms/SortField'
import ImageUploader from '@/components/forms/ImageUploader'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function EditSliderPage({ params }) {
    const { id } = use(params)
    const { data, isLoading } = useSlider(id)
    const { updateSlider } = useSliderMutations()
    const slider = data?.data

    if (isLoading) return <div className="p-6 text-center text-text-secondary">در حال بارگذاری...</div>
    if (!slider) return <div className="p-6 text-center text-text-secondary">اسلایدر یافت نشد</div>

    return (
        <Formik
            initialValues={{
                title: slider.title || '',
                subtitle: slider.subtitle || '',
                link: slider.link || '',
                image: null,
                status: String(slider.status ?? 1),
                sort: slider.sort ?? 0,
            }}
            onSubmit={(values, { setErrors }) => {
                const formData = new FormData()
                formData.append('title', values.title)
                formData.append('subtitle', values.subtitle || '')
                formData.append('link', values.link)
                if (values.image && typeof values.image !== 'string') formData.append('image', values.image)
                formData.append('status', values.status)
                formData.append('sort', String(values.sort || 0))
                formData.append('_method', 'PUT')
                updateSlider({ id: slider.id, data: formData, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ویرایش اسلایدر" subtitle="مشخصات اسلایدر را ویرایش کنید">
                    <FormSection title="تصویر اسلایدر">
                        <ImageUploader name="image" label="تصویر" currentImage={slider.image} />
                    </FormSection>

                    <FormSection title="مشخصات">
                        <FormGrid cols={2}>
                            <TextField name="title" label="عنوان" placeholder="عنوان اسلایدر" required />
                            <TextareaField name="subtitle" label="زیرنویس" placeholder="توضیحات کوتاه" rows={2} />
                        </FormGrid>
                        <FormGrid cols={3}>
                            <TextField name="link" label="لینک" placeholder="https://" required className="col-span-2" />
                            <SortField name="sort" label="ترتیب نمایش" />
                        </FormGrid>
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
                        <Link href="/admin/slider" className="btn btn-outline btn-sm">انصراف</Link>
                        <button type="submit" className="btn btn-primary btn-sm">بروزرسانی اسلایدر</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}