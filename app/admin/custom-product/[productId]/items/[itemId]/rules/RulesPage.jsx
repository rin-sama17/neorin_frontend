'use client'
import { useState } from 'react'
import { useCustomProductRuleMutations } from '@/hooks/admin'
import Table from '@/common/other/Table'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import { Plus, Save } from 'lucide-react'

const OPERATORS = [
    { value: 'equals', label: 'برابر با' },
    { value: 'not_equals', label: 'مخالف با' },
    { value: 'greater_than', label: 'بزرگتر از' },
    { value: 'less_than', label: 'کوچکتر از' },
    { value: 'contains', label: 'شامل' },
]

const ACTIONS = [
    { value: 'show', label: 'نمایش' },
    { value: 'hide', label: 'مخفی کردن' },
    { value: 'require', label: 'اجباری کردن' },
]

const RuleForm = ({ item, productId, onDone }) => {
    const { createRule } = useCustomProductRuleMutations()
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        condition_attribute_id: '',
        condition_operator: 'equals',
        condition_value: '',
        target_attribute_id: '',
        target_value: '',
        action: 'show',
        priority: 1,
    })

    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        try {
            await createRule({
                productId: Number(productId),
                itemId: item.id,
                data: {
                    ...form,
                    condition_attribute_id: parseInt(form.condition_attribute_id),
                    target_attribute_id: parseInt(form.target_attribute_id),
                    priority: parseInt(form.priority),
                },
                setErrors,
            })
            onDone?.()
        } finally {
            setLoading(false)
        }
    }

    const attrs = item.attributes || []
    const inputCls = 'input w-full text-sm'

    return (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-text-primary">قانون جدید</h3>
            <div className="grid lg:grid-cols-5 gap-3">
                <div>
                    <label className="label text-xs">شرط: ویژگی</label>
                    <select className={inputCls} value={form.condition_attribute_id} onChange={e => update('condition_attribute_id', e.target.value)} required>
                        <option value="">انتخاب</option>
                        {attrs.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="label text-xs">شرط: عملگر</label>
                    <select className={inputCls} value={form.condition_operator} onChange={e => update('condition_operator', e.target.value)}>
                        {OPERATORS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </div>
                <div>
                    <label className="label text-xs">شرط: مقدار</label>
                    <input className={inputCls} value={form.condition_value} onChange={e => update('condition_value', e.target.value)} required placeholder="مقدار شرط" />
                </div>
                <div>
                    <label className="label text-xs">هدف: ویژگی</label>
                    <select className={inputCls} value={form.target_attribute_id} onChange={e => update('target_attribute_id', e.target.value)} required>
                        <option value="">انتخاب</option>
                        {attrs.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="label text-xs">عمل</label>
                    <select className={inputCls} value={form.action} onChange={e => update('action', e.target.value)}>
                        {ACTIONS.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
                    </select>
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div>
                    <label className="label text-xs">اولویت</label>
                    <input type="number" min={1} className="input w-20 text-sm" value={form.priority} onChange={e => update('priority', e.target.value)} />
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={onDone} className="btn btn-outline text-sm">انصراف</button>
                    <button type="submit" disabled={loading} className="btn btn-primary text-sm">
                        <Save size={14} />
                        {loading ? '...' : 'ذخیره'}
                    </button>
                </div>
            </div>
        </form>
    )
}

const RulesPage = ({ item, rules, productId }) => {
    const { deleteRule } = useCustomProductRuleMutations()
    const [showForm, setShowForm] = useState(false)

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-base font-semibold text-text-primary">قوانین داینامیک</h2>
                    <p className="text-xs text-text-secondary mt-1">
                        {rules.length} قانون تعریف شده
                    </p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-outline text-sm">
                    <Plus size={14} />
                    قانون جدید
                </button>
            </div>

            {showForm && <RuleForm item={item} productId={productId} onDone={() => setShowForm(false)} />}

            <Table headers={['#', 'شرط', 'عملگر', 'مقدار شرط', 'هدف', 'عمل', 'اولویت', '']}>
                {rules.map(rule => {
                    const condAttr = item.attributes?.find(a => a.id === rule.condition_attribute_id)
                    const targetAttr = item.attributes?.find(a => a.id === rule.target_attribute_id)
                    const op = OPERATORS.find(o => o.value === rule.condition_operator)
                    const act = ACTIONS.find(a => a.value === rule.action)

                    return (
                        <tr key={rule.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="px-3 py-3 text-sm">{rule.id}</td>
                            <td className="px-3 py-3 text-sm text-text-primary">{condAttr?.name || rule.condition_attribute_id}</td>
                            <td className="px-3 py-3 text-sm text-text-secondary">{op?.label || rule.condition_operator}</td>
                            <td className="px-3 py-3 text-sm font-mono text-text-primary">{rule.condition_value}</td>
                            <td className="px-3 py-3 text-sm text-text-primary">{targetAttr?.name || rule.target_attribute_id}</td>
                            <td className="px-3 py-3">
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                    rule.action === 'show' ? 'bg-green-50 text-green-700' :
                                    rule.action === 'hide' ? 'bg-red-50 text-red-700' :
                                    'bg-amber-50 text-amber-700'
                                }`}>
                                    {act?.label || rule.action}
                                </span>
                            </td>
                            <td className="px-3 py-3 text-sm text-text-secondary">{rule.priority}</td>
                            <td className="px-3 py-3">
                                <ConfirmAllert title="حذف قانون" helper="آیا از حذف این قانون مطمئن هستید؟"
                                    onConfirm={() => deleteRule({ productId: Number(productId), itemId: item.id, ruleId: rule.id })} />
                            </td>
                        </tr>
                    )
                })}
            </Table>

            {rules.length === 0 && !showForm && (
                <div className="text-center py-12 text-text-secondary text-sm">
                    هیچ قانونی تعریف نشده است.
                </div>
            )}
        </div>
    )
}

export default RulesPage
