'use client'
import { Formik, Form } from 'formik'
import { useCategoryMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SortField from '@/components/forms/SortField'
import Link from 'next/link'

const CreateCategoryPage = () => {
    const { createCategory } = useCategoryMutations()

    return (
        <Formik
            initialValues={{ name: '', description: '', sort: 0 }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await createCategory({ data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="دسته‌بندی جدید" subtitle="ایجاد دسته‌بندی جدید برای محصولات">
                    <FormSection title="اطلاعات دسته‌بندی">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام دسته‌بندی" required />
                            <SortField name="sort" label="ترتیب" />
                        </FormGrid>
                        <div className="mt-4">
                            <TextareaField name="description" label="توضیحات" rows={3} />
                        </div>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">ذخیره</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default CreateCategoryPage
