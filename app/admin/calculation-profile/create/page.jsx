'use client'
import { Formik, Form } from 'formik'
import { useCalculationProfileMutations } from '@/hooks/admin'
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

const CreateCalculationProfilePage = () => {
    const { createProfile } = useCalculationProfileMutations()

    return (
        <Formik
            initialValues={{ name: '', key: '', strategy: 'generic', description: '', status: 'active' }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await createProfile({ data: values, setErrors })
                } catch (e) { /* handled by hook */ }
            }}
        >
            <Form>
                <FormContainer title="پروفایل محاسبه جدید" subtitle="ایجاد پروفایل محاسبه قیمت جدید">
                    <FormSection title="اطلاعات پروفایل">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام پروفایل" required />
                            <TextField name="key" label="کلید یکتا" required placeholder="quilt_calculation" />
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
                        <Link href="/admin/calculation-profile" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">ذخیره</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default CreateCalculationProfilePage
