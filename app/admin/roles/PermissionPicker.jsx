'use client'

import { useMemo } from 'react'
import { useFormikContext } from 'formik'

const RESOURCE_LABELS = {
    products: 'محصولات',
    categories: 'دسته‌بندی‌ها',
    'category-attributes': 'ویژگی‌ها',
    'category-values': 'مقادیر ویژگی',
    fabrics: 'پارچه‌ها',
    sizes: 'سایزها',
    colors: 'رنگ‌ها',
    discounts: 'تخفیف‌ها',
    states: 'استان‌ها',
    galleries: 'گالری',
    pages: 'صفحات',
    sliders: 'اسلایدرها',
    settings: 'تنظیمات',
    'custom-products': 'محصولات اختصاصی',
    'calculation-profiles': 'پروفایل‌های محاسبه',
    formulas: 'فرمول‌ها',
    orders: 'سفارش‌ها',
    cart: 'سبد خرید',
    checkout: 'تسویه حساب',
    users: 'کاربران',
    roles: 'نقش‌ها',
    profile: 'پروفایل',
    dashboard: 'داشبورد',
}

const SLUG_LABELS = {
    'settings.manage': 'مدیریت تنظیمات',
    'custom-products.manage-items': 'مدیریت آیتم‌ها',
    'custom-products.manage-rules': 'مدیریت قوانین',
    'orders.view-own': 'مشاهده سفارش‌های خود',
    'checkout.create': 'ایجاد سفارش',
    'profile.update-own': 'ویرایش پروفایل',
    'dashboard.view': 'مشاهده داشبورد',
}

const ACTION_LABELS = {
    view: 'مشاهده',
    create: 'ایجاد',
    update: 'ویرایش',
    delete: 'حذف',
    manage: 'مدیریت',
}

export default function PermissionPicker({ permissions = [] }) {
    const { values, setFieldValue } = useFormikContext()
    const selected = values.permissions || []

    const groups = useMemo(() => {
        const map = {}

        permissions.forEach(permission => {
            const [resource, action] = permission.slug.split('.')
            const key = resource || permission.slug

            if (!map[key]) {
                map[key] = {
                    label: RESOURCE_LABELS[key] || key,
                    items: [],
                }
            }

            map[key].items.push({
                id: permission.id,
                label:
                    SLUG_LABELS[permission.slug] ||
                    ACTION_LABELS[action] ||
                    action ||
                    permission.slug,
            })
        })

        return Object.entries(map).map(([key, group]) => ({
            key,
            ...group,
        }))
    }, [permissions])

    const toggle = (id, checked) => {
        setFieldValue(
            'permissions',
            checked
                ? [...selected, id]
                : selected.filter(item => item !== id),
        )
    }

    const toggleGroup = (group, checked) => {
        const ids = group.items.map(item => item.id)
        setFieldValue(
            'permissions',
            checked
                ? Array.from(new Set([...selected, ...ids]))
                : selected.filter(item => !ids.includes(item)),
        )
    }

    if (!groups.length) {
        return (
            <div className="text-sm text-text-secondary">
                دسترسی‌ای یافت نشد.
            </div>
        )
    }

    return (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {groups.map(group => {
                const allChecked = group.items.every(item =>
                    selected.includes(item.id),
                )
                const someChecked = group.items.some(item =>
                    selected.includes(item.id),
                )

                return (
                    <div
                        key={group.key}
                        className="border border-slate-200 rounded-xl p-4"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-semibold text-text-primary">
                                {group.label}
                            </span>
                            <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs text-text-secondary">
                                <input
                                    type="checkbox"
                                    checked={allChecked}
                                    ref={el => {
                                        if (el) el.indeterminate = someChecked && !allChecked
                                    }}
                                    onChange={e =>
                                        toggleGroup(group, e.target.checked)
                                    }
                                    className="rounded border-slate-300"
                                />
                                {allChecked ? 'حذف همه' : 'انتخاب همه'}
                            </label>
                        </div>
                        <div className="space-y-2">
                            {group.items.map(item => (
                                <label
                                    key={item.id}
                                    className="inline-flex items-center gap-2 cursor-pointer select-none w-full"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selected.includes(item.id)}
                                        onChange={e =>
                                            toggle(item.id, e.target.checked)
                                        }
                                        className="rounded border-slate-300"
                                    />
                                    <span className="text-xs text-text-secondary">
                                        {item.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
