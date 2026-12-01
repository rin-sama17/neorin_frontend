'use client'
import React from 'react'
import { Formik, Form } from 'formik'
import { useCalculationProfile, useCalculationProfileMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SelectField from '@/components/forms/SelectField'
import StatusField from '@/components/forms/StatusField'
import Link from 'next/link'

const strategyOptions = [
    { value: 'quilt', label: 'لحاف / پتو' },
    { value: 'sheet', label: 'ملحفه' },
    { value: 'pillow', label: 'بالشت' },
    { value: 'cover', label: 'روتختی' },
    { value: 'generic', label: 'عمومی' },
]

const EditCalculationProfilePage = ({ params }) => {
    const { id } = React.use(params)
    const { data: profileData, isLoading } = useCalculationProfile(id)
    const { updateProfile } = useCalculationProfileMutations()

    if (isLoading) return <div className="animate-pulse p-8">...</div>
    if (!profileData) return <div>پروفایل یافت نشد</div>

    const p = profileData.data || profileData

    return (
        <Formik
            initialValues={{
                name: p.name || '',
                key: p.key || '',
                strategy: p.strategy || 'generic',
                description: p.description || '',
                status: p.status === 'active' ? 'active' : 'inactive',
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateProfile({ id: Number(id), data: values, setErrors })
                } catch (e) { /* handled by hook */ }
            }}
        >
            <Form>
                <FormContainer title="ویرایش پروفایل محاسبه" subtitle={`ویرایش "${p.name}"`}>
                    <FormSection title="اطلاعات پروفایل">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام پروفایل" required />
                            <TextField name="key" label="کلید یکتا" required />
                        </FormGrid>
                        <FormGrid cols={2}>
                            <SelectField name="strategy" label="استراتژی" options={strategyOptions} />
                            <StatusField name="status" label="وضعیت" />
                        </FormGrid>
                        <div className="mt-4">
                            <TextareaField name="description" label="توضیحات" rows={3} />
                        </div>
                    </FormSection>
                    <FormActions>
                        <Link href={`/admin/calculation-profile/${id}/formulas`} className="btn btn-outline">فرمول‌ها</Link>
                        <Link href="/admin/calculation-profile" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">بروزرسانی</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditCalculationProfilePage
