'use client'

import { useState } from 'react'
import { Tag, Check, X } from 'lucide-react'
import Button from '../ui/Button'

export function CouponBox({ appliedCode, onApply, onRemove }) {
    const [code, setCode] = useState('')

    if (appliedCode) {
        return (
            <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-sm text-emerald-600">
                    <Check className="h-4 w-4" />
                    <span>کد «{appliedCode}» اعمال شد</span>
                </div>
                <button onClick={onRemove} aria-label="حذف کد تخفیف">
                    <X className="h-4 w-4 text-emerald-500 hover:text-emerald-700" />
                </button>
            </div>
        )
    }

    return (
        <div className="flex items-center gap-2">
            <div className="relative flex-1">
                <Tag className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    placeholder="کد تخفیف"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-white pr-9 pl-3 text-sm text-primary placeholder:text-gray-400 outline-none focus:border-primary/30"
                />
            </div>
            <Button variant="outline" className="h-10 px-4"
                disabled={!code}
                onClick={() => code && onApply(code)}>
                اعمال
            </Button>
        </div>
    )
}
