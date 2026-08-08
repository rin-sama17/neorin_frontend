// hooks/useCart.js
'use client'
import { useState, useEffect, useCallback } from 'react'
import axios from '@/lib/axios'
import toast from 'react-hot-toast'

export const useCart = () => {
    const [cart, setCart] = useState(null)
    const [loading, setLoading] = useState(false)

    const fetchCart = useCallback(async () => {
        try {
            const res = await axios.get('/api/cart')
            setCart(res.data)
        } catch (err) {
            console.error(err)
        }
    }, [])

    const addToCart = async ({
        item_type,
        product_id,
        size_id = null,
        quantity = 1,
        fabric_ids = null,
        attributes = [],
    }) => {
        setLoading(true)
        try {
            const res = await axios.post('/api/cart/add', {
                item_type,
                product_id,
                size_id,
                quantity,
                fabric_ids,
                attributes,
            })
            setCart(res.data)
            toast.success('به سبد خرید اضافه شد')
        } catch (err) {
            toast.error('خطا در افزودن به سبد')
        } finally {
            setLoading(false)
        }
    }

    const addMany = async items => {
        setLoading(true)
        try {
            const res = await axios.post('/api/cart/add-many', { items })
            setCart(res.data)
            toast.success('محصولات به سبد اضافه شدند')
        } catch (err) {
            toast.error('خطا در افزودن به سبد')
        } finally {
            setLoading(false)
        }
    }

    const updateQty = async (itemId, quantity) => {
        try {
            const res = await axios.patch(`/api/cart/${itemId}`, { quantity })
            setCart(res.data)
        } catch (err) {
            toast.error('خطا در بروزرسانی')
        }
    }

    const removeItem = async itemId => {
        try {
            const res = await axios.delete(`/api/cart/${itemId}`)
            setCart(res.data)
            toast.success('از سبد حذف شد')
        } catch (err) {
            toast.error('خطا در حذف')
        }
    }

    const clearCart = async () => {
        try {
            await axios.delete('/api/cart')
            setCart(null)
        } catch (err) {
            toast.error('خطا')
        }
    }

    useEffect(() => {
        fetchCart()
    }, [fetchCart])

    return {
        cart,
        loading,
        addToCart,
        addMany,
        updateQty,
        removeItem,
        clearCart,
        fetchCart,
        count: cart?.count ?? 0,
        total: cart?.total ?? 0,
    }
}
