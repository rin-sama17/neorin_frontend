'use client'

import { Formik, Form } from 'formik'
import { useSliderMutations } from '@/hooks/admin'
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

export default function CreateSliderForm() {
    const { createSlider } = useSliderMutations()

    return (
        <Formik
            initialValues={{
                title: '',
                description: '',
                link: '',
                image: null,
                type:0,
                status: '1',
                sort: 0,
            }}
            onSubmit={(values, { setErrors }) => {
                const formData = new FormData()
                formData.append('title', values.title)
                formData.append('description', values.description || '')
                formData.append('link', values.link)
                if (values.image) formData.append('image', values.image)
                formData.append('status', values.status)
                formData.append('sort', String(values.sort || 0))
                createSlider({ data: formData, setErrors })
            }}
        >
        {({values})=>(

            <Form>
                <FormContainer title="ایجاد اسلایدر جدید" description="تصویر و مشخصات اسلایدر را وارد کنید">
                    <FormSection title="تصویر اسلایدر">
                        <ImageUploader name="image" label="تصویر" required />
                    </FormSection>
                    <FormSection title="نوع">
                        <FormGrid cols={1}>
                            <SelectField
                                name="type"
                                label="نوع"
                                options={[
                                    { value: '0', label: 'تصویر' },
                                    { value: '1', label: 'کپشن دار' },
                                ]}
                                required
                                />
                        </FormGrid>
                    </FormSection>

    <FormSection title="مشخصات">
                        <FormGrid cols={2}>
                            <TextField name="title" label="عنوان" placeholder="عنوان اسلایدر" required />
{values.type==1&&(
                            <TextareaField name="description" label="زیرنویس" placeholder="توضیحات کوتاه" rows={2} />
                        )}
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
                        <button type="submit" className="btn btn-primary btn-sm">ذخیره اسلایدر</button>
                    </FormActions>
                </FormContainer>
            </Form>
    )}
        </Formik>
    )
}