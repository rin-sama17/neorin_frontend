'use client'
import { Formik, Form } from 'formik'
import { useCategoryAttributeMutations, useCategories } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import Link from 'next/link'

const CreateAttributePage = () => {
    const { createAttribute } = useCategoryAttributeMutations()
    const { data: categories = [] } = useCategories()

    const categoryOptions = categories.map(c => ({ value: c.id, label: c.name }))
    const typeOptions = [
        { value: 0, label: 'انتخاب ادمین' },
        { value: 1, label: 'انتخاب کاربر' },
    ]
    const statusOptions = [
        { value: 1, label: 'فعال' },
        { value: 0, label: 'غیرفعال' },
    ]

    return (
        <Formik
            initialValues={{ name: '', unit: '', category_id: '', type: '', status: 1 }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await createAttribute({ data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="ویژگی جدید" subtitle="ایجاد ویژگی جدید برای دسته‌بندی">
                    <FormSection title="اطلاعات ویژگی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام ویژگی" required />
                            <TextField name="unit" label="واحد" placeholder="متر، کیلوگرم..." />
                        </FormGrid>
                        <FormGrid cols={3}>
                            <SelectField name="category_id" label="دسته‌بندی" options={categoryOptions} placeholder="انتخاب دسته‌بندی" required />
                            <SelectField name="type" label="نوع" options={typeOptions} placeholder="انتخاب نوع" required />
                            <SelectField name="status" label="وضعیت" options={statusOptions} placeholder="انتخاب وضعیت" />
                        </FormGrid>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category-attribute" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">ذخیره</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default CreateAttributePage
