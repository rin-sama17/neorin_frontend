import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useFetch } from './useQuery'
import { useBusy } from './useBusy'

export const useCustomProducts = options =>
    useFetch('/api/admin/custom-products', options)

export const useCustomProduct = (id, options) =>
    useFetch(id ? `/api/admin/custom-products/${id}` : null, options)

export const useCustomProductItem = (productId, itemId, options) =>
    useFetch(
        productId && itemId
            ? `/api/admin/custom-products/${productId}/custom-product-items/${itemId}`
            : null,
        options,
    )

export const useCustomProductRules = (productId, itemId, options) =>
    useFetch(
        productId && itemId
            ? `/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules`
            : null,
        options,
    )

export const useCustomProductMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createCustomProduct] = useBusy(
        async ({ data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            return axios
                .post('/api/admin/custom-products', data)
                .then(res => {
                    if (res.status === 201) {
                        toast.success('محصول اختصاصی با موفقیت ساخته شد')
                        router.push('/admin/custom-product')
                        router.refresh()
                    }
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                })
        },
    )

    const [isUpdating, updateCustomProduct] = useBusy(
        async ({ id, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            const updatePromise = axios
                .put(`/api/admin/custom-products/${id}`, data)
                .then(res => {
                    if (res.status === 200) {
                        router.push('/admin/custom-product')
                        router.refresh()
                        return
                    }
                    throw new Error()
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                    throw new Error()
                })
            return toast.promise(updatePromise, {
                loading: 'در حال بروزرسانی...',
                success: 'محصول اختصاصی با موفقیت بروزرسانی شد',
                error: 'خطا در انجام عملیات',
            })
        },
    )

    const [isDeleting, deleteCustomProduct] = useBusy(async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/custom-products/${id}`)
            .then(res => {
                if (res.status === 200) {
                    router.refresh()
                    return res.data.message
                }
                throw new Error('مشکلی پیش امده')
            })
            .catch(error => {
                const message =
                    error.response?.data?.message || 'خطا در انجام عملیات'
                throw new Error(message)
            })
        return toast.promise(deletePromise, {
            loading: 'در حال حذف...',
            success: message => message,
            error: err => err.message,
        })
    })

    return {
        createCustomProduct,
        updateCustomProduct,
        deleteCustomProduct,
        isCreating,
        isUpdating,
        isDeleting,
    }
}

export const useCustomProductItemMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createItem] = useBusy(
        async ({ productId, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            return axios
                .post(
                    `/api/admin/custom-products/${productId}/custom-product-items`,
                    data,
                )
                .then(res => {
                    if (res.status === 201) {
                        toast.success('آیتم با موفقیت ساخته شد')
                        router.refresh()
                    }
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                })
        },
    )

    const [isUpdating, updateItem] = useBusy(
        async ({ productId, itemId, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            const updatePromise = axios
                .put(
                    `/api/admin/custom-products/${productId}/custom-product-items/${itemId}`,
                    data,
                )
                .then(res => {
                    if (res.status === 200) {
                        router.refresh()
                        return
                    }
                    throw new Error()
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                    throw new Error()
                })
            return toast.promise(updatePromise, {
                loading: 'در حال بروزرسانی...',
                success: 'آیتم با موفقیت بروزرسانی شد',
                error: 'خطا در انجام عملیات',
            })
        },
    )

    const [isDeleting, deleteItem] = useBusy(
        async ({ productId, itemId }) => {
            await csrf()
            const deletePromise = axios
                .delete(
                    `/api/admin/custom-products/${productId}/custom-product-items/${itemId}`,
                )
                .then(res => {
                    if (res.status === 200) {
                        router.refresh()
                        return res.data.message
                    }
                    throw new Error('مشکلی پیش امده')
                })
                .catch(error => {
                    const message =
                        error.response?.data?.message || 'خطا در انجام عملیات'
                    throw new Error(message)
                })
            return toast.promise(deletePromise, {
                loading: 'در حال حذف...',
                success: message => message,
                error: err => err.message,
            })
        },
    )

    return {
        createItem,
        updateItem,
        deleteItem,
        isCreating,
        isUpdating,
        isDeleting,
    }
}

export const useCustomProductRuleMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createRule] = useBusy(
        async ({ productId, itemId, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            return axios
                .post(
                    `/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules`,
                    data,
                )
                .then(res => {
                    if (res.status === 201) {
                        toast.success('قانون با موفقیت ساخته شد')
                        router.refresh()
                    }
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                })
        },
    )

    const [isDeleting, deleteRule] = useBusy(
        async ({ productId, itemId, ruleId }) => {
            await csrf()
            const deletePromise = axios
                .delete(
                    `/api/admin/custom-products/${productId}/custom-product-items/${itemId}/custom-product-rules/${ruleId}`,
                )
                .then(res => {
                    if (res.status === 200) {
                        router.refresh()
                        return res.data.message
                    }
                    throw new Error('مشکلی پیش امده')
                })
                .catch(error => {
                    const message =
                        error.response?.data?.message || 'خطا در انجام عملیات'
                    throw new Error(message)
                })
            return toast.promise(deletePromise, {
                loading: 'در حال حذف...',
                success: message => message,
                error: err => err.message,
            })
        },
    )

    return {
        createRule,
        deleteRule,
        isCreating,
        isDeleting,
    }
}
