'use client'

import Button from '@/components/ui/Button'

export default function CartError({ reset }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-lg font-semibold text-primary">سبد خرید در دسترس نیست</h2>
      <p className="max-w-sm text-sm text-gray-400">
        در دریافت اطلاعات سبد خرید خطایی رخ داد. لطفاً دوباره تلاش کنید.
      </p>
      <Button variant="primary" onClick={reset}>تلاش مجدد</Button>
    </div>
  )
}
