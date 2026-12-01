'use client';
import useSWR from 'swr';
import { customProductApi } from '@/lib/custom-product-api';

export const useCustomProduct = (slug) => {
  const { data, error, isLoading } = useSWR(
    slug ? `/api/custom-products/${slug}` : null,
    () => customProductApi.detail(slug),
  );
  return { data, error, isLoading };
};
