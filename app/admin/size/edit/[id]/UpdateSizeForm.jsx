'use client'

import { Formik, Form } from 'formik'
import { useSizeMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import TextField from '@/components/forms/TextField'
import StatusField from '@/components/forms/StatusField'
import SortField from '@/components/forms/SortField'
import Link from 'next/link'

export default function UpdateSizeForm({ size }) {
    const { updateSize, isUpdating } = useSizeMutations()

    return (
        <Formik
            initialValues={{
                name: size.name || '',
                product_id: size.product?.id ?? size.product_id ?? '',
                status: size.status === 1 || size.status === 'active' ? 'active' : 'inactive',
                sort: size.sort ?? '',
            }}
            onSubmit={(values, { setErrors }) => {
                updateSize({ id: size.id, data: values, setErrors })
            }}
        >
            <Form>
                <FormContainer title="ویرایش سایز">
                    <FormSection title="مشخصات سایز">
                        <FormGrid cols={2}>
                            <TextField name="name" label="نام سایز" placeholder="مثال: بزرگ" required />
                            <TextField
                                name="product_id"
                                label="شناسه محصول"
                                placeholder="اختیاری"
                                type="number"
                            />
                        </FormGrid>
                    </FormSection>
                    <FormSection title="تنظیمات">
                        <FormGrid cols={3}>
                            <StatusField name="status" label="وضعیت" />
                            <SortField name="sort" label="ترتیب نمایش" />
                        </FormGrid>
                    </FormSection>
                    <FormActions align="left">
                        <Link href="/admin/size" className="btn btn-outline">انصراف</Link>
                        <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                            {isUpdating ? 'در حال ذخیره...' : 'ذخیره'}
                        </button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}
