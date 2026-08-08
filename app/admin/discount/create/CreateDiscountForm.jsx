'use client'

import { Formik, Form } from 'formik'
import { useDiscountMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import NumberField from '@/components/forms/NumberField'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function CreateDiscountForm() {
    const { createDiscount } = useDiscountMutations()

    return (
        <Formik
            initialValues={{
                name: '',
                percent: '',
                type: 'percent',
                max_amount: '',
                min_amount: '',
                starts_at: '',
                expires_at: '',
                status: '1',
            }}
            onSubmit={(values, { setErrors }) => {
                createDiscount({
                    data: {
                        ...values,
                        percent: Number(values.percent),
                        max_amount: values.max_amount ? Number(values.max_amount) : null,
                        min_amount: values.min_amount ? Number(values.min_amount) : null,
                        status: Number(values.status),
                    },
                    setErrors,
                })
            }}
        >
            <Form>
                <FormContainer title="ایجاد تخفیف جدید" subtitle="مشخصات و محدودیت‌های تخفیف را وارد کنید">
                    <FormSection title="اطلاعات اصلی">
                        <FormGrid cols={3}>
                            <TextField name="name" label="نام تخفیف" placeholder="تخفیف تابستانی" required />
                            <NumberField name="percent" label="درصد / مبلغ تخفیف" placeholder="۲۰" required min={1} max={100} />
                            <SelectField
                                name="type"
                                label="نوع تخفیف"
                                options={[
                                    { value: 'percent', label: 'درصدی' },
                                    { value: 'fixed', label: 'ثابت' },
                                ]}
                                required
                            />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="محدودیت‌ها">
                        <FormGrid cols={2}>
                            <NumberField name="max_amount" label="حداکثر مبلغ تخفیف" placeholder="۲۰۰۰۰۰" min={0} />
                            <NumberField name="min_amount" label="حداقل مبلغ تخفیف" placeholder="۵۰۰۰۰" min={0} />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="زمان‌بندی">
                        <FormGrid cols={2}>
                            <TextField name="starts_at" label="تاریخ شروع" type="date" required />
                            <TextField name="expires_at" label="تاریخ پایان" type="date" required />
                        </FormGrid>
                    </FormSection>

                    <FormSection title="وضعیت">
                        <FormGrid cols={1}>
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
                        <Link href="/admin/discount" className="btn btn-outline btn-sm">انصراف</Link>
                        <button type="submit" className="btn btn-primary btn-sm">ذخیره تخفیف</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}