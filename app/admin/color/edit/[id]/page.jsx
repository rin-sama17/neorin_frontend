'use client'

import React from 'react'
import { useColor } from '@/hooks/admin'
import UpdateColorForm from './UpdateColorForm'

export default function EditColorPage({ params }) {
    const { id } = React.use(params)
    const { data: colorData, isLoading } = useColor(id)

    if (isLoading) return <div className="text-center py-8 text-text-secondary">در حال بارگذاری...</div>
    if (!colorData?.data) return null

    return <UpdateColorForm color={colorData.data} />
}
