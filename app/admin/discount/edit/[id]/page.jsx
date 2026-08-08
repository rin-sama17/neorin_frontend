'use client'

import { use } from 'react'
import { Formik, Form } from 'formik'
import { useDiscount, useDiscountMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import SelectField from '@/components/forms/SelectField'
import NumberField from '@/components/forms/NumberField'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'

export default function EditDiscountPage({ params }) {
    const { id } = use(params)
    const { data, isLoading } = useDiscount(id)
    const { updateDiscount } = useDiscountMutations()
    const discount = data?.data

    if (isLoading) return <div className="p-6 text-center text-text-secondary">در حال بارگذاری...</div>
    if (!discount) return <div className="p-6 text-center text-text-secondary">تخفیف یافت نشد</div>

    return (
        <Formik
            initialValues={{
                name: discount.name || '',
                percent: discount.percent || '',
                type: discount.type || 'percent',
                max_amount: discount.max_amount || '',
                min_amount: discount.min_amount || '',
                starts_at: discount.starts_at ? discount.starts_at.slice(0, 10) : '',
                expires_at: discount.expires_at ? discount.expires_at.slice(0, 10) : '',
                status: String(discount.status ?? 1),
            }}
            onSubmit={(values, { setErrors }) => {
                updateDiscount({
                    id: discount.id,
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
                <FormContainer title="ویرایش تخفیف" subtitle="مشخصات تخفیف را ویرایش کنید">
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
                        <button type="submit" className="btn btn-primary btn-sm">بروزرسانی تخفیف</button>
                    </FormActions>
                </FormContainer>
            </Form>
        </Formik>
    )
}