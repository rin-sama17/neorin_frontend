'use client';

import useSWR from 'swr';
import axios from '@/lib/axios';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export const useAddressRequest = () => {
  const router = useRouter();

  const {
    data: addresses,
    error,
    isLoading,
    mutate,
  } = useSWR('/api/panel/addresses', async () => {
    try {
      const { data } = await axios.get('/api/panel/addresses');
      return data;
    } catch (error) {
      throw error;
    }
  });
  const csrf = () => axios.get('/sanctum/csrf-cookie');

  const createAddress = async ({ setErrors, ...props }) => {
    await csrf();
    setErrors({});

    return axios
      .post('/api/panel/addresses', props)
      .then((res) => {
        if (res.status === 201) {
          toast.success('آدرس با موفقیت ثبت شد');
          mutate();
          router.refresh();
        }
      })
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
      });
  };

  const updateAddress = async ({ setErrors, addressId, ...props }) => {
    await csrf();
    setErrors({});

    const updatePromise = axios
      .put(`/api/panel/addresses/${addressId}`, props)
      .then((res) => {
        if (res.status === 200) {
          mutate();
          router.refresh();
          return;
        }
        throw new Error();
      })
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
        throw new Error();
      });

    return toast.promise(updatePromise, {
      loading: 'در حال بروزرسانی...',
      success: 'آدرس با موفقیت بروزرسانی شد',
      error: 'خطا در انجام عملیات',
    });
  };

  const deleteAddress = async ({ id }) => {
    await csrf();

    const deletePromise = axios
      .delete(`/api/panel/addresses/${id}`)
      .then((res) => {
        if (res.status === 200 || res.status === 204) {
          mutate();
          router.refresh();
          return res.data?.message ?? 'آدرس حذف شد';
        }
        throw new Error('مشکلی پیش آمد');
      })
      .catch((error) => {
        const message = error.response?.data?.message || 'خطایی رخ داد';
        throw new Error(message);
      });

    return toast.promise(deletePromise, {
      loading: 'در حال حذف...',
      success: (message) => message,
      error: (err) => err.message,
    });
  };

  const setDefaultAddress = async ({ id }) => {
    await csrf();

    const defaultPromise = axios
      .patch(`/api/panel/addresses/${id}/default`)
      .then((res) => {
        mutate();
        router.refresh();
        return res.data;
      })
      .catch((error) => {
        const message = error.response?.data?.message || 'خطایی رخ داد';
        throw new Error(message);
      });

    return toast.promise(defaultPromise, {
      loading: 'در حال تغییر...',
      success: 'آدرس پیش‌فرض تغییر کرد',
      error: (err) => err.message,
    });
  };

  return {
    addresses,
    error,
    isLoading,
    createAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  };
};
