'use client'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const SuccessPage = ({ params }) => {
    const { id } = React.use(params)
    return (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">پرداخت موفق</h1>
            <p className="text-sm text-text-secondary">سفارش #{id} با موفقیت ثبت شد</p>
            <Link href={`/orders/${id}`} className="btn btn-primary mt-2">مشاهده سفارش</Link>
        </div>
    )
}

export default SuccessPage