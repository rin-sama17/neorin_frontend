'use client'

import { use } from 'react'
import { Formik, Form, Field } from 'formik'
import { useUser, useUserMutations, useRoles } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function EditUserPage({ params }) {
    const { id } = use(params)
    const { data, isLoading } = useUser(id)
    const { updateUser } = useUserMutations()
    const { data: rolesData, isLoading: rolesLoading } = useRoles()
    const user = data?.data
    const roles = rolesData?.data || rolesData || []

    if (isLoading || rolesLoading) return <div className="p-6 text-center text-text-secondary">در حال بارگذاری...</div>
    if (!user) return <div className="p-6 text-center text-text-secondary">کاربر یافت نشد</div>

    return (
        <Formik
            initialValues={{
                name: user.name || '',
                mobile: user.mobile || '',
                email: user.email || '',
                password: '',
                roles: (user.roles || []).map(role => role.id),
                status: String(user.status ?? 1),
            }}
            onSubmit={(values, { setErrors }) => {
                const data = {
                    name: values.name,
                    mobile: values.mobile,
                    email: values.email,
                    roles: values.roles,
                    status: Number(values.status),
                }
                if (values.password) data.password = values.password
                updateUser({ id: user.id, data, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ویرایش کاربر" subtitle="مشخصات کاربر را ویرایش کنید">
                    <FormSection title="اطلاعات شخصی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام" placeholder="نام کاربر" required />
                            <TextField name="mobile" label="موبایل" placeholder="09123456789" required />
                        </FormGrid>
                        <FormGrid cols={2}>
                            <TextField name="email" label="ایمیل" placeholder="user@example.com" type="email" required />
                            <TextField name="password" label="رمز عبور (اختیاری)" placeholder="حداقل ۶ کاراکتر" type="password" />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="نقش و وضعیت">
                        <FormGrid cols={2}>
                            <div className="w-full">
                                <span className="label">نقش‌ها</span>
                                <div className="space-y-2">
                                    {roles.map(role => (
                                        <label
                                            key={role.id}
                                            className="inline-flex items-center gap-2.5 cursor-pointer select-none"
                                        >
                                            <Field
                                                name="roles"
                                                type="checkbox"
                                                value={role.id}
                                                className="rounded border-slate-300"
                                            />
                                            <span className="text-sm text-text-primary">
                                                {role.name}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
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
                        <Link href="/admin/users" className="btn btn-outline btn-sm">انصراف</Link>
                        <button type="submit" className="btn btn-primary btn-sm">بروزرسانی کاربر</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}
