'use client';
import useSWR from 'swr';
import axios from '@/lib/axios';

const fetcher = (url) => axios.get(url).then((res) => res.data);

export const useOrders = () => {
  const { data, error, isLoading } = useSWR('/api/orders', fetcher);
  return { data: data?.data ?? [], error, isLoading };
};
