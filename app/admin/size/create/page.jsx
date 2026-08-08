'use client'

import { useSearchParams } from 'next/navigation'
import CreateSizeForm from './CreateSizeForm'

export default function CreateSizePage() {
    const searchParams = useSearchParams()
    const productId = searchParams.get('product_id')

    return <CreateSizeForm productId={productId ? Number(productId) : null} />
}
