'use client'

import React from 'react'
import { useSize } from '@/hooks/admin'
import UpdateSizeForm from './UpdateSizeForm'

export default function EditSizePage({ params }) {
    const { id } = React.use(params)
    const { data: sizeData, isLoading } = useSize(id)

    if (isLoading) return <div className="text-center py-8 text-text-secondary">در حال بارگذاری...</div>
    if (!sizeData?.data) return null

    return <UpdateSizeForm size={sizeData.data} />
}
