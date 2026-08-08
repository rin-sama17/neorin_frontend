import Axios from 'axios'

const axios = Axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
    },
    withCredentials: true,
    withXSRFToken: true,
})

axios.interceptors.request.use(config => {
    return config
})

axios.interceptors.response.use(
    response => response,
    async error => {
        const originalRequest = error.config

        if (error.response?.status === 419 && !originalRequest._retry) {
            originalRequest._retry = true
            try {
                await axios.get('/sanctum/csrf-cookie')
                return axios(originalRequest)
            } catch {
                return Promise.reject(error)
            }
        }

        return Promise.reject(error)
    },
)

export default axios
