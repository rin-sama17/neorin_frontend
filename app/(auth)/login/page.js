"use client";

import Link from "next/link";
import { useAuth } from "@/(auth)/service/auth";
import { useState } from "react";
import { Formik, Form } from "formik";
import Input from "@/common/inputs/Input";
import InputError from "@/common/inputs/InputError";
import Label from "@/common/inputs/Label";
import OtpVerify from "../components/OtpVerify";
import PhoneInput from "@/common/inputs/PhoneInput";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const Page = () => {
  const { otp } = useAuth({
    middleware: "guest",
    redirectIfAuthenticated: "/dashboard",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");

  return (
    <Formik
      initialValues={{ mobile: "" }}
      onSubmit={async (values, { setErrors }) => {
        const mobile = `098${values.mobile}`;
        otp({
          mobile,
          setErrors,
          setToken,
          setMessage,
        });
      }}
    >
      {({ values }) => (
        <>
          {token ? (
            <OtpVerify
              mobile={`098${values.mobile}`}
              token={token}
              setMessage={setMessage}
              setError={setError}
              setToken={setToken}
            />
          ) : (
            <Form>
              <Label htmlFor="mobile">شماره</Label>

              <PhoneInput name="mobile" />

              <div className="flex items-center justify-start mt-4">
                {/* <Link
                  href='/login_with_password'
                  onClick={() =>
                    sessionStorage.setItem('login_mobile', values.mobile)
                  }
                  className='underline text-sm text-gray-600 hover:text-gray-900'>
                  ورود با رمز عبور
                </Link> */}
                <button className="btn btn-primary mr-4" type="submit">
                  دریافت رمز یکبار مصرف
                </button>
              </div>
            </Form>
          )}

          {error && (
            <div className="flex items-start gap-2.5 w-full py-3 px-4 my-3 rounded-xl border border-red-100 bg-red-50 text-red-600 animate-in fade-in slide-in-from-top-1 duration-200">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
              <span className="text-sm leading-6">{error}</span>
            </div>
          )}

          {message && !error && (
            <div className="flex items-start gap-2.5 w-full py-3 px-4 my-3 rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 animate-in fade-in slide-in-from-top-1 duration-200">
              <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
              <span className="text-sm leading-6">{message}</span>
            </div>
          )}
        </>
      )}
    </Formik>
  );
};

export default Page;
