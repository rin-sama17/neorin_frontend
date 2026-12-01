'use client'
import React from 'react'
import Link from 'next/link'
import { Plus, Trash2 } from 'lucide-react'
import { useCalculationProfile, useFormulas, useFormulaMutations } from '@/hooks/admin'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Formik, Form } from 'formik'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SelectField from '@/components/forms/SelectField'
import NumberField from '@/components/forms/NumberField'
import { useState } from 'react'

const operatorOptions = [
    { value: '+', label: '+' },
    { value: '-', label: '-' },
    { value: '*', label: '×' },
    { value: '/', label: '÷' },
]

const typeOptions = [
    { value: 'area', label: 'مساحت' },
    { value: 'perimeter', label: 'محیط' },
    { value: 'fixed', label: 'ثابت' },
    { value: 'linear', label: 'خطی' },
]

const FormulaForm = ({ profileId, onDone }) => {
    const { createFormula } = useFormulaMutations()

    return (
        <Formik
            initialValues={{ name: '', expression: '', operator: '+', type: 'fixed', sort: 1, priority: 1, description: '' }}
            onSubmit={async (values, { setErrors, resetForm }) => {
                try {
                    await createFormula({ profileId: Number(profileId), data: values, setErrors })
                    resetForm()
                    onDone?.()
                } catch (e) { /* handled */ }
            }}
        >
            <Form className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h3 className="font-semibold text-text-primary">فرمول جدید</h3>
                <div className="grid lg:grid-cols-3 gap-3">
                    <TextField name="name" label="نام فرمول" required />
                    <TextField name="expression" label="عبارت" required placeholder="width * height * rate" />
                    <SelectField name="operator" label="عملگر" options={operatorOptions} />
                </div>
                <div className="grid lg:grid-cols-3 gap-3">
                    <SelectField name="type" label="نوع" options={typeOptions} />
                    <NumberField name="sort" label="ترتیب" />
                    <NumberField name="priority" label="اولویت" />
                </div>
                <TextareaField name="description" label="توضیحات" rows={2} />
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={onDone} className="btn btn-outline text-sm">انصراف</button>
                    <button type="submit" className="btn btn-primary text-sm">ذخیره</button>
                </div>
            </Form>
        </Formik>
    )
}

const FormulasPage = ({ params }) => {
    const { profileId } = React.use(params)
    const { data: profileData, isLoading: profileLoading } = useCalculationProfile(profileId)
    const { data: formulasData, isLoading: formulasLoading } = useFormulas(profileId)
    const { deleteFormula } = useFormulaMutations()
    const [showForm, setShowForm] = useState(false)

    const formulas = formulasData?.data || formulasData || []
    const profile = profileData?.data || profileData

    if (profileLoading || formulasLoading) return <div className="animate-pulse p-8">...</div>

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                <Link href="/admin/calculation-profile" className="hover:text-primary">پروفایل‌ها</Link>
                <span>/</span>
                <span className="text-text-primary">{profile?.name} — فرمول‌ها</span>
            </div>

            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold text-text-primary">فرمول‌های {profile?.name}</h1>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary text-sm">
                    <Plus size={14} />
                    فرمول جدید
                </button>
            </div>

            {showForm && <FormulaForm profileId={profileId} onDone={() => setShowForm(false)} />}

            <Table headers={['#', 'نام', 'عبارت', 'عملگر', 'نوع', 'ترتیب', '']}>
                {formulas.map(f => (
                    <tr key={f.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{f.id}</td>
                        <td className="px-3 py-3 font-medium">{f.name}</td>
                        <td className="px-3 py-3 text-sm font-mono text-text-secondary">{f.expression}</td>
                        <td className="px-3 py-3 text-sm">{f.operator}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{f.type}</td>
                        <td className="px-3 py-3 text-sm text-text-secondary">{f.sort}</td>
                        <td className="px-3 py-3">
                            <ConfirmAllert title="حذف فرمول" helper="آیا از حذف این فرمول مطمئن هستید؟" onConfirm={() => deleteFormula({ profileId: Number(profileId), id: f.id })} />
                        </td>
                    </tr>
                ))}
            </Table>

            {formulas.length === 0 && !showForm && (
                <div className="text-center py-12 text-text-secondary">فرمولی تعریف نشده است.</div>
            )}
        </div>
    )
}

export default FormulasPage
