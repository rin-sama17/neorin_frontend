'use client'
import { Formik, Form } from 'formik'
import { useCategoryValueMutations, useCategoryAttributes } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import NumberField from '@/components/forms/NumberField'
import SelectField from '@/components/forms/SelectField'
import Link from 'next/link'

const CreateCategoryValuePage = () => {
    const { createCategoryValue } = useCategoryValueMutations()
    const { data: attributes = [] } = useCategoryAttributes()

    const attributeOptions = attributes.map(a => ({ value: a.id, label: a.name }))
    const statusOptions = [
        { value: 1, label: 'فعال' },
        { value: 0, label: 'غیرفعال' },
    ]

    return (
        <Formik
            initialValues={{ value: '', price: '', category_attribute_id: '', status: 1 }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await createCategoryValue({ data: values, setErrors })
                } catch {}
            }}
        >
            <Form>
                <FormContainer title="مقدار جدید" subtitle="ایجاد مقدار جدید برای ویژگی">
                    <FormSection title="اطلاعات مقدار">
                        <FormGrid cols={2}>
                            <TextField name="value" label="مقدار" required placeholder="مثال: قرمز" />
                            <NumberField name="price" label="هزینه" min={0} placeholder="۰" />
                        </FormGrid>
                        <FormGrid cols={2}>
                            <SelectField name="category_attribute_id" label="ویژگی" options={attributeOptions} placeholder="انتخاب ویژگی" required />
                            <SelectField name="status" label="وضعیت" options={statusOptions} placeholder="انتخاب وضعیت" />
                        </FormGrid>
                    </FormSection>
                    <FormActions>
                        <Link href="/admin/category-value" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary">ذخیره</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}

export default CreateCategoryValuePage
