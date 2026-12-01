'use client';
import useSWR from 'swr';
import axios from '@/lib/axios';

const fetcher = (url) => axios.get(url).then((res) => res.data);

export const useOrder = (id) => {
  const { data, error, isLoading } = useSWR(id ? `/api/orders/${id}` : null, fetcher);
  return { data, error, isLoading };
};
