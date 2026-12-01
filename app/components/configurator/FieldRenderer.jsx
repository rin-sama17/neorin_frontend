'use client'
import { useConfigurator } from './ConfiguratorProvider'

export function FieldRenderer({ attribute, itemId, visible }) {
    const { selections, setSelection, visibleAttributes } = useConfigurator()

    if (visible === false) return null

    const value = selections[itemId]?.[attribute.id] || ''

    const handleChange = (val) => {
        setSelection(itemId, attribute.id, val)
    }

    const inputType = attribute.input_type || 'select'
    const options = attribute.values || []
    const isVisible = visibleAttributes[itemId]?.[attribute.id] !== false

    if (!isVisible) return null

    switch (inputType) {
        case 'text':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <input type="text" className="input w-full" value={value} onChange={e => handleChange(e.target.value)} placeholder={attribute.placeholder || ''} />
                    {attribute.required && value === '' && <p className="text-xs text-red-500">این فیلد الزامی است</p>}
                </div>
            )

        case 'number':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <input type="number" className="input w-full" value={value} onChange={e => handleChange(e.target.value)} min={attribute.min || 0} max={attribute.max || 9999} placeholder={attribute.placeholder || ''} />
                </div>
            )

        case 'select':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <select className="input w-full" value={value} onChange={e => handleChange(e.target.value)}>
                        <option value="">{attribute.placeholder || 'انتخاب کنید'}</option>
                        {options.map(opt => (
                            <option key={opt.id} value={opt.id}>{opt.name}</option>
                        ))}
                    </select>
                </div>
            )

        case 'radio':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <div className="flex flex-wrap gap-3">
                        {options.map(opt => (
                            <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name={`attr_${attribute.id}`} value={opt.id} checked={String(value) === String(opt.id)} onChange={() => handleChange(opt.id)} className="text-primary" />
                                <span className="text-sm">{opt.name}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )

        case 'color':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <div className="flex flex-wrap gap-2">
                        {options.map(opt => (
                            <button key={opt.id} type="button" onClick={() => handleChange(opt.id)}
                                className={`w-10 h-10 rounded-full border-2 transition-all ${String(value) === String(opt.id) ? 'border-primary scale-110' : 'border-slate-200 hover:scale-105'}`}
                                style={{ backgroundColor: opt.code || opt.value || '#ccc' }} title={opt.name}
                            />
                        ))}
                    </div>
                </div>
            )

        case 'fabric':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {options.map(opt => (
                            <button key={opt.id} type="button" onClick={() => handleChange(opt.id)}
                                className={`p-3 rounded-xl border-2 text-center transition-all ${String(value) === String(opt.id) ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-slate-300'}`}
                            >
                                {opt.image && <img src={opt.image} alt={opt.name} className="w-full h-16 object-cover rounded-lg mb-2" />}
                                <span className="text-sm font-medium">{opt.name}</span>
                                {opt.price && <span className="text-xs text-text-secondary block mt-0.5">{Number(opt.price).toLocaleString()} تومان</span>}
                            </button>
                        ))}
                    </div>
                </div>
            )

        case 'dimension':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-text-secondary">طول (سانتی‌متر)</label>
                            <input type="number" className="input w-full" value={value.split('x')[0] || ''} onChange={e => handleChange(`${e.target.value}x${value.split('x')[1] || ''}`)} min={attribute.min_width || 0} placeholder="طول" />
                        </div>
                        <div>
                            <label className="text-xs text-text-secondary">عرض (سانتی‌متر)</label>
                            <input type="number" className="input w-full" value={value.split('x')[1] || ''} onChange={e => handleChange(`${value.split('x')[0] || ''}x${e.target.value}`)} min={attribute.min_height || 0} placeholder="عرض" />
                        </div>
                    </div>
                </div>
            )

        case 'checkbox':
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <div className="flex flex-wrap gap-3">
                        {options.map(opt => (
                            <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" value={opt.id} checked={String(value).split(',').includes(String(opt.id))}
                                    onChange={() => {
                                        const current = value ? String(value).split(',') : []
                                        const updated = current.includes(String(opt.id))
                                            ? current.filter(v => v !== String(opt.id))
                                            : [...current, String(opt.id)]
                                        handleChange(updated.join(','))
                                    }} className="rounded border-slate-300 text-primary"
                                />
                                <span className="text-sm">{opt.name}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )

        default:
            return (
                <div className="space-y-1.5">
                    <label className="label">{attribute.name}</label>
                    <select className="input w-full" value={value} onChange={e => handleChange(e.target.value)}>
                        <option value="">انتخاب کنید</option>
                        {options.map(opt => (
                            <option key={opt.id} value={opt.id}>{opt.name}</option>
                        ))}
                    </select>
                </div>
            )
    }
}