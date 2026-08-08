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

export default function UpdateColorForm({ color }) {
    const { updateColor, isUpdating } = useColorMutations()

    return (
        <Formik
            initialValues={{
                name: color.name || '',
                code: (color.code || color.hex || '').toUpperCase(),
                status: color.status === 1 || color.status === 'active' ? 'active' : 'inactive',
            }}
            onSubmit={(values, { setErrors }) => {
                updateColor({ id: color.id, data: values, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ویرایش رنگ">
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
                        <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                            {isUpdating ? 'در حال ذخیره...' : 'ذخیره'}
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}
