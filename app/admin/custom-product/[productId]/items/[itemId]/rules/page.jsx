'use client'
import React from 'react'
import Link from 'next/link'
import { useCustomProductItem, useCustomProductRules, useCustomProductRuleMutations } from '@/hooks/admin'
import RulesPage from './RulesPage'

const RulesPageWrapper = ({ params }) => {
    const { productId, itemId } = React.use(params)
    const { data: itemData, isLoading: itemLoading } = useCustomProductItem(productId, itemId)
    const { data: rulesData, isLoading: rulesLoading } = useCustomProductRules(productId, itemId)

    if (itemLoading || rulesLoading) return <div className="animate-pulse p-8">...</div>
    if (!itemData) return <div>آیتم یافت نشد</div>

    const item = itemData.data || itemData
    const rules = rulesData?.data || rulesData || []

    return (
        <div className="space-y-6">
            <div>
                <div className="flex items-center gap-2 text-sm text-text-secondary mb-1">
                    <Link href="/admin/custom-product" className="hover:text-primary transition-colors">محصولات اختصاصی</Link>
                    <span>/</span>
                    <Link href={`/admin/custom-product/items/${productId}`} className="hover:text-primary transition-colors">آیتم‌ها</Link>
                    <span>/</span>
                    <span>قوانین «{item.name}»</span>
                </div>
                <h1 className="text-lg font-semibold text-text-primary">
                    قوانین داینامیک: {item.name}
                </h1>
            </div>
            <RulesPage item={item} rules={rules} productId={productId} />
        </div>
    )
}

export default RulesPageWrapper
