'use client';

import Link from 'next/link';
import { useAuth } from '@/(auth)/service/auth';
import { Formik, Form } from 'formik';
import Input from '@/common/inputs/Input';
import Label from '@/common/inputs/Label';

const LoginWithPwd = () => {
  const { login } = useAuth({
    middleware: 'guest',
  });
  const mobile = sessionStorage.getItem('login_mobile') ?? '';
  return (
    <Formik
      initialValues={{ mobile: mobile, password: '' }}
      onSubmit={async (values, { setErrors }) => {
        login({
          ...values,
          setErrors,
        });
      }}>
      <Form>
        <Label htmlFor='mobile'>شماره</Label>

        <Input type='text' name='mobile' placeholder='شماره موبایل' />
        <Input type='password' name='password' placeholder='رمز عبور' />

        <div className='flex items-center justify-start mt-4'>
          <Link
            href='/login'
            className='underline text-sm text-gray-600 hover:text-gray-900'>
            ورود با رمز یکبار مصرف
          </Link>
          <button className='btn btn-primary mr-4' type='submit'>
            ورود
          </button>
        </div>
      </Form>
    </Formik>
  );
};

export default LoginWithPwd;
