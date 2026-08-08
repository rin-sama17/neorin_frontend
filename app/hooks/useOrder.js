'use client';
import axios from '@/lib/axios';
import { useRouter } from 'next/navigation';

export const useOrder = () => {
  const router = useRouter();

  const csrf = () => axios.get('/sanctum/csrf-cookie');

  const checkout = async ({ setErrors, ...props }) => {
    await csrf();
    setErrors(null);
    axios
      .post('/api/admin/product/category-attribute', props)
      .then((res) => {
        if (res.status === 201) {
          router.push(res.payment_url, { target: '_blank' });
        }
      })
      .catch((error) => {
        if (error.response.status !== 422) throw error;

        setErrors(error.response.data.errors);
      });
  };

  return {
    checkout,
  };
};
