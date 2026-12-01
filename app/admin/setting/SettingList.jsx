'use client'

import { useState } from 'react'
import { useSettings, useSettingMutations } from '@/hooks/admin'
import Table from '@/common/other/Table'
import toast from 'react-hot-toast'

export default function SettingList() {
    const { data, isLoading } = useSettings()
    const { updateSetting } = useSettingMutations()
    const settings = data?.data || []
    const [editingId, setEditingId] = useState(null)
    const [editValue, setEditValue] = useState('')

    const handleEdit = (setting) => {
        setEditingId(setting.id)
        setEditValue(setting.value)
    }

    const handleSave = async (setting) => {
        try {
            await updateSetting({ id: setting.id, data: { value: editValue } })
            setEditingId(null)
            setEditValue('')
            toast.success('تنظیمات با موفقیت بروزرسانی شد')
        } catch {
            toast.error('خطا در بروزرسانی تنظیمات')
        }
    }

    const handleCancel = () => {
        setEditingId(null)
        setEditValue('')
    }

    return (
        <div className="w-full p-4">
            <h1 className="text-xl mb-4 text-text-primary">مدیریت تنظیمات</h1>

            <Table headers={['#', 'کلید', 'مقدار', 'عملیات']}>
                {settings.map(setting => (
                    <tr key={setting.id} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-3 py-3 text-sm">{setting.id}</td>
                        <td className="px-3 py-3 font-medium text-sm">{setting.key}</td>
                        <td className="px-3 py-3 text-sm">
                            {editingId === setting.id ? (
                                <input
                                    type="text"
                                    value={editValue}
                                    onChange={e => setEditValue(e.target.value)}
                                    className="input w-full text-sm"
                                    autoFocus
                                />
                            ) : (
                                <span className="text-text-secondary">{setting.value}</span>
                            )}
                        </td>
                        <td className="px-3 py-3">
                            {editingId === setting.id ? (
                                <div className="flex gap-2">
                                    <button onClick={() => handleSave(setting)} className="btn btn-primary btn-sm">ذخیره</button>
                                    <button onClick={handleCancel} className="btn btn-outline btn-sm">انصراف</button>
                                </div>
                            ) : (
                                <button onClick={() => handleEdit(setting)} className="btn btn-outline btn-sm">ویرایش</button>
                            )}
                        </td>
                    </tr>
                ))}
            </Table>
        </div>
    )
}