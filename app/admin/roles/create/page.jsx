'use client'

import { Formik, Form } from 'formik'
import { useRoleMutations, usePermissions } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import Link from 'next/link'
import PermissionPicker from '../PermissionPicker'

const CreateRolePage = () => {
    const { createRole } = useRoleMutations()
    const { data: permissionsData, isLoading } = usePermissions()
    const permissions = permissionsData?.data || permissionsData || []

    if (isLoading)
        return (
            <div className="animate-pulse p-8 space-y-4">
                <div className="h-8 bg-slate-100 rounded w-1/3" />
                <div className="h-64 bg-slate-50 rounded-2xl" />
            </div>
        )

    return (
        <Formik
            initialValues={{ name: '', slug: '', permissions: [] }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await createRole({ data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer
                    title="نقش جدید"
                    subtitle="ایجاد نقش جدید برای کاربران"
                >
                    <FormSection title="اطلاعات نقش">
                        <FormGrid cols={2}>
                            <TextField
                                name="name"
                                label="نام نقش"
                                placeholder="مدیر محتوا"
                                required
                            />
                            <TextField
                                name="slug"
                                label="نامک نقش"
                                placeholder="content-manager"
                                dir="ltr"
                                required
                            />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="دسترسی‌ها">
                        <PermissionPicker permissions={permissions} />
                    </FormSection>

                    <FormActions>
                        <Link href="/admin/roles" className="btn btn-outline">
                            انصراف
                        </Link>
                        <button type="submit" className="btn btn-primary">
                            ذخیره
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default CreateRolePage
