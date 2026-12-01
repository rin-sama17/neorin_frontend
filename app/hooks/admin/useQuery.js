import useSWR from 'swr'
import axios from '@/lib/axios'

const fetcher = url => axios.get(url).then(res => res.data)

export const useFetch = (key, options) => {
    const { data, error, isLoading, mutate } = useSWR(key, fetcher, options)

    return { data, error, isLoading, mutate }
}
