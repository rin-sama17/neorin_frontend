import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useFetch } from './useQuery'
import { useBusy } from './useBusy'

export const useRoles = options => useFetch('/api/admin/roles', options)

export const useRole = (id, options) =>
    useFetch(id ? `/api/admin/roles/${id}` : null, options)

export const usePermissions = options =>
    useFetch('/api/admin/permission', options)

export const useRoleMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createRole] = useBusy(async ({ data, setErrors }) => {
        await csrf()
        setErrors?.(null)
        return axios
            .post('/api/admin/roles', data)
            .then(res => {
                if (res.status === 201) {
                    toast.success('نقش با موفقیت ساخته شد')
                    router.push('/admin/roles')
                    router.refresh()
                }
            })
            .catch(error => {
                if (error.response.status !== 422) throw error
                setErrors?.(error.response.data.errors)
            })
    })

    const [isUpdating, updateRole] = useBusy(
        async ({ id, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            const updatePromise = axios
                .put(`/api/admin/roles/${id}`, data)
                .then(res => {
                    if (res.status === 200) {
                        router.push('/admin/roles')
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
                success: 'نقش با موفقیت بروزرسانی شد',
                error: 'خطا در انجام عملیات',
            })
        },
    )

    const [isDeleting, deleteRole] = useBusy(async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/roles/${id}`)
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
        createRole,
        updateRole,
        deleteRole,
        isCreating,
        isUpdating,
        isDeleting,
    }
}
