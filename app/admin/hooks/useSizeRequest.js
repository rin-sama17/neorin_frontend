import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
export const useSizeRequest = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const createSize = async ({ setErrors, data, productId }) => {
        await csrf()
        setErrors(null)
        return axios
            .post('/api/admin/product/sizes', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Accept: 'application/json',
                },
            })
            .then(res => {
                if (res.status === 201) {
                    toast.success(`سایز با موفقیت ساخته شد`)
                    router.push(
                        productId
                            ? `/admin/size?product_id=${productId}`
                            : '/admin/size',
                    )
                    router.refresh()
                }
            })
            .catch(error => {
                if (error.response.status !== 422) throw error

                setErrors(error.response.data.errors)
            })
    }

    const updateSize = async ({
        setErrors,

        sizeId,
        data,
    }) => {
        await csrf()
        setErrors(null)
        data.append('_method', 'PUT')

        const updatePromise = axios
            .post(`/api/admin/product/sizes/${sizeId}`, data)
            .then(res => {
                if (res.status === 200) {
                    router.push('/admin/size')
                    router.refresh()
                    return
                }
                throw new Error()
            })
            .catch(error => {
                if (error.response.status !== 422) throw error

                setErrors(error.response.data.errors)
                throw new Error()
            })
        return toast.promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'سایز با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات',
        })
    }

    const deleteSize = async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/product/sizes/${id}`)
            .then(res => {
                if (res.status === 200) {
                    router.refresh()
                    return res.data.message
                }
                throw new Error('مشکلی پیش امده')
            })
            .catch(error => {
                const message =
                    error.response?.data?.message || 'An error occurred'
                throw new Error(message)
            })

        return toast.promise(deletePromise, {
            loading: 'در حال حذف...',
            success: message => message,
            error: err => err.message,
        })
    }

    return {
        createSize,
        updateSize,
        deleteSize,
    }
}
