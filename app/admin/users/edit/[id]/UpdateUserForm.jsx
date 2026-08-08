'use client'

import { Formik, Form } from 'formik'
import { useUserMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function UpdateUserForm({ user }) {
    const { updateUser } = useUserMutations()

    return (
        <Formik
            initialValues={{
                name: user.name || '',
                mobile: user.mobile || '',
                email: user.email || '',
                password: '',
                role: user.role || 'user',
                status: String(user.status ?? 1),
            }}
            onSubmit={(values, { setErrors }) => {
                const data = {
                    name: values.name,
                    mobile: values.mobile,
                    email: values.email,
                    role: values.role,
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
                            <SelectField
                                name="role"
                                label="نقش"
                                options={[
                                    { value: 'user', label: 'کاربر' },
                                    { value: 'admin', label: 'ادمین' },
                                ]}
                                required
                            />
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