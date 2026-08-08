'use client'

import React from 'react'
import { useFabric } from '@/hooks/admin'
import UpdateFabricForm from './UpdateFabricForm'

export default function EditFabricPage({ params }) {
    const { id } = React.use(params)
    const { data: fabricData, isLoading } = useFabric(id)

    if (isLoading) return <div className="text-center py-8 text-text-secondary">در حال بارگذاری...</div>
    if (!fabricData?.data) return null

    return <UpdateFabricForm fabric={fabricData.data} />
}
