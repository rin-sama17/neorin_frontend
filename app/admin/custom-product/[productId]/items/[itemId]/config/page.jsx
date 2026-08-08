'use client'
import React from 'react'
import { Formik, Form } from 'formik'
import {
    useCustomProductItem,
    useCustomProductItemMutations,
} from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import FormSection from '@/components/forms/FormSection'
import FormGrid from '@/components/forms/FormGrid'
import FormActions from '@/components/forms/FormActions'
import SelectField from '@/components/forms/SelectField'
import NumberField from '@/components/forms/NumberField'
import TextField from '@/components/forms/TextField'
import Link from 'next/link'

const strategyOptions = [
    { value: 'quilt', label: 'لحاف / پتو' },
    { value: 'sheet', label: 'ملحفه' },
    { value: 'pillow', label: 'بالشت' },
    { value: 'cover', label: 'روتختی' },
    { value: 'generic', label: 'عمومی' },
]

const laborTypeOptions = [
    { value: 'fixed', label: 'ثابت' },
    { value: 'per_area', label: 'بر اساس مساحت' },
    { value: 'per_meter', label: 'بر اساس متر' },
]

const ConfigPage = ({ params }) => {
    const { productId, itemId } = params
    const { data: itemData, isLoading } = useCustomProductItem(
        productId,
        itemId,
    )
    const { updateItem } = useCustomProductItemMutations()

    if (isLoading) return <div className="animate-pulse p-8">...</div>
    if (!itemData) return <div>آیتم یافت نشد</div>

    const item = itemData.data || itemData
    const config = item.calculation_config || {}

    return (
        <Formik
            initialValues={{
                calculation_strategy: config.calculation_strategy || 'quilt',
                labor_type: config.labor?.type || 'fixed',
                labor_rate: config.labor?.rate || 0,
                fiber_enabled: config.fiber?.enabled ?? true,
                fiber_density: config.fiber?.density_grams_per_m2 || 300,
                fiber_price_per_gram: config.fiber?.price_per_gram || 0.1,
                profit_percent: config.profit_percent || 20,
                vat_percent: config.vat_percent || 10,
                elastic_rate: config.elastic_rate || 0,
                zipper_rate: config.zipper_rate || 0,
                handle_rate: config.handle_rate || 0,
                handle_count: config.handle_count || 0,
                production_rate: config.production_rate || 0,
            }}
            onSubmit={async (values, { setErrors }) => {
                try {
                    await updateItem({
                        productId: Number(productId),
                        itemId: Number(itemId),
                        data: {
                            calculation_config: {
                                calculation_strategy:
                                    values.calculation_strategy,
                                labor: {
                                    type: values.labor_type,
                                    rate: Number(values.labor_rate),
                                },
                                fiber: {
                                    enabled: values.fiber_enabled,
                                    density_grams_per_m2: Number(
                                        values.fiber_density,
                                    ),
                                    price_per_gram: Number(
                                        values.fiber_price_per_gram,
                                    ),
                                },
                                profit_percent: Number(values.profit_percent),
                                vat_percent: Number(values.vat_percent),
                                elastic_rate: Number(values.elastic_rate),
                                zipper_rate: Number(values.zipper_rate),
                                handle_rate: Number(values.handle_rate),
                                handle_count: Number(values.handle_count),
                                production_rate: Number(values.production_rate),
                            },
                        },
                        setErrors,
                    })
                } catch {}
            }}>
            {({ values, setFieldValue }) => (
                <Form>
                    <FormContainer
                        title="تنظیمات محاسبه قیمت"
                        subtitle={`تنظیمات آیتم "${item.name}"`}>
                        <FormSection title="استراتژی محاسبه">
                            <FormGrid cols={3}>
                                <SelectField
                                    name="calculation_strategy"
                                    label="نوع محاسبه"
                                    options={strategyOptions}
                                />
                                <NumberField
                                    name="profit_percent"
                                    label="درصد سود"
                                    min={0}
                                />
                                <NumberField
                                    name="vat_percent"
                                    label="درصد مالیات"
                                    min={0}
                                />
                            </FormGrid>
                        </FormSection>

                        <FormSection title="هزینه دستمزد">
                            <FormGrid cols={2}>
                                <SelectField
                                    name="labor_type"
                                    label="نوع دستمزد"
                                    options={laborTypeOptions}
                                />
                                <NumberField
                                    name="labor_rate"
                                    label="نرخ دستمزد (تومان)"
                                    min={0}
                                />
                            </FormGrid>
                        </FormSection>

                        <FormSection title="الیاف">
                            <div className="flex items-center gap-2 mb-4">
                                <input
                                    type="checkbox"
                                    id="fiber-enabled"
                                    checked={values.fiber_enabled}
                                    onChange={e =>
                                        setFieldValue(
                                            'fiber_enabled',
                                            e.target.checked,
                                        )
                                    }
                                    className="rounded border-slate-300"
                                />
                                <label
                                    htmlFor="fiber-enabled"
                                    className="text-sm text-text-secondary">
                                    فعال‌سازی محاسبه الیاف
                                </label>
                            </div>
                            {values.fiber_enabled && (
                                <FormGrid cols={2}>
                                    <NumberField
                                        name="fiber_density"
                                        label="تراکم (گرم/مترمربع)"
                                        min={0}
                                    />
                                    <NumberField
                                        name="fiber_price_per_gram"
                                        label="قیمت هر گرم (تومان)"
                                        min={0}
                                        step={0.01}
                                    />
                                </FormGrid>
                            )}
                        </FormSection>

                        <FormSection title="لوازم جانبی">
                            <FormGrid cols={2}>
                                <NumberField
                                    name="elastic_rate"
                                    label="نرخ کش (تومان/متر)"
                                    min={0}
                                />
                                <NumberField
                                    name="zipper_rate"
                                    label="نرخ زیپ (تومان/متر)"
                                    min={0}
                                />
                                <NumberField
                                    name="handle_rate"
                                    label="نرخ دسته (تومان)"
                                    min={0}
                                />
                                <NumberField
                                    name="handle_count"
                                    label="تعداد دسته"
                                    min={0}
                                />
                                <NumberField
                                    name="production_rate"
                                    label="نرخ تولید (تومان)"
                                    min={0}
                                />
                            </FormGrid>
                        </FormSection>

                        <FormActions>
                            <Link
                                href={`/admin/custom-product/items/${productId}`}
                                className="btn btn-outline">
                                بازگشت
                            </Link>
                            <button type="submit" className="btn btn-primary">
                                ذخیره تنظیمات
                            </button>
                        </FormActions>
                    </FormContainer>
                </Form>
            )}
        </Formik>
    )
}

export default ConfigPage
