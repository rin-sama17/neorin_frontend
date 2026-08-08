'use client'

import { useSettingMutations } from '@/hooks/admin'
import { useState } from 'react'
import Table from '@/common/other/Table'
import toast from 'react-hot-toast'

export default function SettingClientList({ items }) {
    const { updateSetting } = useSettingMutations()
    const [editId, setEditId] = useState(null)
    const [editValue, setEditValue] = useState('')

    const handleSave = async id => {
        try {
            await updateSetting({ id, data: { value: editValue } })
            setEditId(null)
            setEditValue('')
        } catch (e) {
            toast.error('خطا در بروزرسانی')
        }
    }

    if (!items?.length) return <Table headers={['#', 'کلید', 'مقدار', '']} />

    return (
        <Table headers={['#', 'کلید', 'مقدار', '']}>
            {items.map(setting => (
                <tr key={setting.id} className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{setting.id}</td>
                    <td className="px-3 py-3">
                        <code className="text-sm bg-slate-100 px-2 py-1 rounded text-text-secondary">{setting.key || setting.name}</code>
                    </td>
                    <td className="px-3 py-3">
                        {editId === setting.id ? (
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={editValue}
                                    onChange={e => setEditValue(e.target.value)}
                                    className="input max-w-xs"
                                    autoFocus
                                />
                                <button onClick={() => handleSave(setting.id)} className="btn btn-primary text-xs">
                                    ذخیره
                                </button>
                                <button onClick={() => setEditId(null)} className="btn text-xs">
                                    انصراف
                                </button>
                            </div>
                        ) : (
                            <span className="text-sm text-text-primary">{setting.value}</span>
                        )}
                    </td>
                    <td className="px-3 py-3">
                        <button
                            onClick={() => { setEditId(setting.id); setEditValue(setting.value) }}
                            className="btn text-xs"
                        >
                            ویرایش
                        </button>
                    </td>
                </tr>
            ))}
        </Table>
    )
}
