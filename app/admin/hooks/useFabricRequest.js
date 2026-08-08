import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
export const useFabricRequest = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const createFabric = async ({ setErrors, data }) => {
        await csrf()
        setErrors(null)
        axios
            .post('/api/admin/product/fabrics', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Accept: 'application/json',
                },
            })
            .then(res => {
                if (res.status === 201) {
                    toast.success(`پارچه با موفقیت ساخته شد`)
                    router.push('/admin/fabric')
                    router.refresh()
                }
            })
            .catch(error => {
                if (error.response.status !== 422) throw error

                setErrors(error.response.data.errors)
            })
    }

    const updateFabric = async ({
        setErrors,

        fabricId,
        data,
    }) => {
        await csrf()
        setErrors(null)
        data.append('_method', 'PUT')

        const updatePromise = axios
            .post(`/api/admin/product/fabrics/${fabricId}`, data)
            .then(res => {
                if (res.status === 200) {
                    router.push('/admin/fabric')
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
        toast.promise(updatePromise, {
            loading: 'در حال بروزرسانی...',
            success: 'پارچه با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات',
        })
    }

    const deleteFabric = async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/product/fabrics/${id}`)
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

        toast.promise(deletePromise, {
            loading: 'در حال حذف...',
            success: message => message,
            error: err => err.message,
        })
    }

    return {
        createFabric,
        updateFabric,
        deleteFabric,
    }
}
