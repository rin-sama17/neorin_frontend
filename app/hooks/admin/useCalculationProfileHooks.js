import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useFetch } from './useQuery'
import { useBusy } from './useBusy'

export const useCalculationProfiles = options =>
    useFetch('/api/admin/calculation-profiles', options)

export const useCalculationProfile = (id, options) =>
    useFetch(id ? `/api/admin/calculation-profiles/${id}` : null, options)

export const useFormulas = (profileId, options) =>
    useFetch(
        profileId ? `/api/admin/calculation-profiles/${profileId}/formulas` : null,
        options,
    )

export const useCalculationProfileMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createProfile] = useBusy(
        async ({ data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            return axios
                .post('/api/admin/calculation-profiles', data)
                .then(res => {
                    if (res.status === 201) {
                        toast.success('پروفایل محاسبه با موفقیت ساخته شد')
                        router.push('/admin/calculation-profile')
                        router.refresh()
                    }
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                })
        },
    )

    const [isUpdating, updateProfile] = useBusy(
        async ({ id, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            const updatePromise = axios
                .put(`/api/admin/calculation-profiles/${id}`, data)
                .then(res => {
                    if (res.status === 200) {
                        router.push('/admin/calculation-profile')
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
                success: 'پروفایل محاسبه با موفقیت بروزرسانی شد',
                error: 'خطا در انجام عملیات',
            })
        },
    )

    const [isDeleting, deleteProfile] = useBusy(async ({ id }) => {
        await csrf()
        const deletePromise = axios
            .delete(`/api/admin/calculation-profiles/${id}`)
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
        createProfile,
        updateProfile,
        deleteProfile,
        isCreating,
        isUpdating,
        isDeleting,
    }
}

export const useFormulaMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isCreating, createFormula] = useBusy(
        async ({ profileId, data, setErrors }) => {
            await csrf()
            setErrors?.(null)
            return axios
                .post(
                    `/api/admin/calculation-profiles/${profileId}/formulas`,
                    data,
                )
                .then(res => {
                    if (res.status === 201) {
                        toast.success('فرمول با موفقیت ساخته شد')
                        router.refresh()
                    }
                })
                .catch(error => {
                    if (error.response.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                })
        },
    )

    const [isDeleting, deleteFormula] = useBusy(
        async ({ profileId, id }) => {
            await csrf()
            const deletePromise = axios
                .delete(
                    `/api/admin/calculation-profiles/${profileId}/formulas/${id}`,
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
        createFormula,
        deleteFormula,
        isCreating,
        isDeleting,
    }
}
