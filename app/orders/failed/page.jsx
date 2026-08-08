'use client'
import { Suspense } from 'react'
import { XCircle } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

function FailedContent() {
    const searchParams = useSearchParams()
    const message = searchParams.get('message') ?? 'پرداخت ناموفق بود'
    return (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
                <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">پرداخت ناموفق</h1>
            <p className="text-sm text-text-secondary">{message}</p>
            <Link href="/cart" className="btn btn-outline mt-2">بازگشت به سبد خرید</Link>
        </div>
    )
}

const FailedPage = () => (
    <Suspense fallback={<div className="py-24 text-center text-text-secondary">...</div>}>
        <FailedContent />
    </Suspense>
)

export default FailedPage
