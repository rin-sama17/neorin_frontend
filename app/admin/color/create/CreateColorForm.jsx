'use client'

import { Formik, Form } from 'formik'
import { useColorMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import StatusField from '@/components/forms/StatusField'
import Link from 'next/link'

export default function CreateColorForm() {
    const { createColor, isCreating } = useColorMutations()

    return (
        <Formik
            initialValues={{ name: '', code: '', status: 'active' }}
            onSubmit={(values, { setErrors }) => {
                createColor({ data: values, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ساخت رنگ جدید">
                    <FormSection title="مشخصات رنگ">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام رنگ" placeholder="مثال: آبی نفتی" required />
                            <TextField name="code" label="کد رنگ" placeholder="#FF8512" required />
                        </FormGrid>
                    </FormSection>
                    <FormSection title="تنظیمات">
                        <FormGrid cols={2}>
                            <StatusField name="status" label="وضعیت" />
                        </FormGrid>
                    </FormSection>
                    <FormActions align="left">
                        <Link href="/admin/color" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary" disabled={isCreating}>
                            {isCreating ? 'در حال ذخیره...' : 'ذخیره'}
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}
