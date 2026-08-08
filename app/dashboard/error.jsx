'use client'

import Button from '@/components/ui/Button'

export default function DashboardError({ reset }) {
    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-lg font-semibold text-primary">مشکلی پیش آمد</h2>
            <p className="max-w-sm text-sm text-text-secondary">در دریافت اطلاعات داشبورد خطایی رخ داد. لطفاً دوباره تلاش کنید.</p>
            <Button onClick={reset}>تلاش مجدد</Button>
        </div>
    )
}