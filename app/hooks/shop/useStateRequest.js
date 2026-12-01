'use client';
import useSWR from 'swr';
import axios from '@/lib/axios';

const fetcher = (url) => axios.get(url).then((res) => res.data);

export const useStateRequest = () => {
  const { data, error, isLoading } = useSWR('/api/states', fetcher);
  return { data: data?.data ?? [], error, isLoading };
};
