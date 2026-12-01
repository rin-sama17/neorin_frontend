'use client';

import { useState } from 'react';
import axios from '@/lib/axios';

export const useOrder = () => {
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  const csrf = () => axios.get('/sanctum/csrf-cookie');

  const checkout = async ({ setErrors, data }) => {
    setErrors(null);
    setPaymentError(null);
    setLoading(true);

    try {
      await csrf();
      const res = await axios.post('/api/orders/checkout', data);

      if (res.data.payment_url) {
        window.open(res.data.payment_url, '_blank');
      } else {
        setPaymentError('خطا در دریافت آدرس درگاه پرداخت');
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors);
        return;
      }

      if (error.response?.status === 400) {
        setPaymentError(
          error.response.data.message || 'خطا در ایجاد تراکنش پرداخت',
        );
        return;
      }

      // خطای شبکه یا سرور (500، قطعی زرین‌پال و ...)
      setPaymentError('مشکلی در برقراری ارتباط پیش آمد. دوباره تلاش کنید.');
    }
  };

  return {
    checkout,
    loading,
    paymentError,
  };
};
