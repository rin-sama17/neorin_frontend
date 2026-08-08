'use client'

import { Formik, Form } from 'formik'
import { useFabricMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import StatusField from '@/components/forms/StatusField'
import SortField from '@/components/forms/SortField'
import ImageUploader from '@/components/forms/ImageUploader'
import Link from 'next/link'

export default function UpdateFabricForm({ fabric }) {
    const { updateFabric, isUpdating } = useFabricMutations()

    const imageUrl = fabric.image
        ? fabric.image.startsWith('http')
            ? fabric.image
            : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${fabric.image}`
        : null

    return (
        <Formik
            initialValues={{
                name: fabric.name || '',
                description: fabric.description || '',
                image: null,
                status: fabric.status === 1 || fabric.status === 'active' ? 'active' : 'inactive',
                sort: fabric.sort ?? '',
            }}
            onSubmit={(values, { setErrors }) => {
                const data = values.image instanceof File
                    ? values
                    : { ...values, image: fabric.image }
                updateFabric({ id: fabric.id, data, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ویرایش پارچه">
                    <FormSection title="تصویر پارچه">
                        <ImageUploader
                            name="image"
                            label="تصویر پارچه"
                            currentImage={imageUrl}
                            required
                        />
                    </FormSection>
                    <FormSection title="مشخصات پارچه">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام پارچه" placeholder="مثال: پارچه مخمل" required />
                            <TextareaField name="description" label="توضیحات" placeholder="توضیحات پارچه" rows={3} />
                        </FormGrid>
                    </FormSection>
                    <FormSection title="تنظیمات">
                        <FormGrid cols={3}>
                            <StatusField name="status" label="وضعیت" />
                            <SortField name="sort" label="ترتیب نمایش" />
                        </FormGrid>
                    </FormSection>
                    <FormActions align="left">
                        <Link href="/admin/fabric" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                            {isUpdating ? 'در حال ذخیره...' : 'ذخیره'}
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}
