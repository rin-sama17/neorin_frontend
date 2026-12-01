import axios from '@/lib/axios'
import { useRouter } from 'next/navigation'
import { useFetch } from './useQuery'
import { useBusy } from './useBusy'

export const useSettings = options => useFetch('/api/admin/setting', options)

export const useSettingMutations = () => {
    const router = useRouter()

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const [isUpdating, updateSetting] = useBusy(
        async ({ id, data, setErrors }) => {
            await csrf()
            return axios
                .put(`/api/admin/setting/${id}`, data)
                .then(res => {
                    if (res.status === 200) {
                        router.refresh()
                        return res.data
                    }
                    throw new Error('مشکلی پیش امده')
                })
                .catch(error => {
                    if (error.response?.status !== 422) throw error
                    setErrors?.(error.response.data.errors)
                    throw new Error()
                })
        },
    )

    return {
        updateSetting,
        isUpdating,
    }
}
