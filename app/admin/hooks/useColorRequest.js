import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
export const useColorRequest = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const createColor = async ({ setErrors, ...props }) => {
        await csrf()
        setErrors(null)
        axios
            .post('/api/admin/product/colors', props)
            .then(res => {
                if (res.status === 201) {
                    toast.success(`رنگ با موفقیت ساخته شد`)
                    router.push('/admin/color')
                    router.refresh()
                }
            })
            .catch(error => {
                if (error.response.status !== 422) throw error

                setErrors(error.response.data.errors)
            })
    }

    const updateColor = async ({ setErrors, colorId, ...props }) => {
        await csrf()
        setErrors(null)

        const updatePromise = axios
            .put(`/api/admin/product/colors/${colorId}`, props)
            .then(res => {
                if (res.status === 200) {
                    router.push('/admin/color')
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
            success: 'رنگ با موفقیت بروزرسانی شد',
            error: 'خطا در انجام عملیات',
        })
    }

    const deleteColor = async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/product/colors/${id}`)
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
        createColor,
        updateColor,
        deleteColor,
    }
}
