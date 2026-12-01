'use client'

import React from 'react'
import { Formik, Form } from 'formik'
import {
    useRole,
    useRoleMutations,
    usePermissions,
} from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import Link from 'next/link'
import PermissionPicker from '../../PermissionPicker'

const EditRolePage = ({ params }) => {
    const { id } = React.use(params)
    const { data: roleData, isLoading } = useRole(id)
    const { updateRole } = useRoleMutations()
    const { data: permissionsData, isLoading: permissionsLoading } =
        usePermissions()

    if (isLoading || permissionsLoading)
        return (
            <div className="animate-pulse p-8 space-y-4">
                <div className="h-8 bg-slate-100 rounded w-1/3" />
                <div className="h-64 bg-slate-50 rounded-2xl" />
            </div>
        )

    const role = roleData?.data || roleData
    if (!role) {
        return (
            <div className="text-center py-12 text-text-secondary">
                نقش یافت نشد
            </div>
        )
    }

    const permissions = permissionsData?.data || permissionsData || []

    return (
        <Formik
            initialValues={{
                name: role.name || '',
                slug: role.slug || '',
                permissions: (role.permissions || []).map(p => p.id),
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateRole({ id, data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer
                    title="ویرایش نقش"
                    subtitle={`ویرایش "${role.name}"`}
                >
                    <FormSection title="اطلاعات نقش">
                        <FormGrid cols={2}>
                            <TextField
                                name="name"
                                label="نام نقش"
                                required
                            />
                            <TextField
                                name="slug"
                                label="نامک نقش"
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
                            بروزرسانی
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default EditRolePage
