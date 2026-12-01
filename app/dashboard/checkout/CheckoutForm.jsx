"use client";

import { Formik, Form } from "formik";
import TextField from "@/components/forms/TextField";
import TextareaField from "@/components/forms/TextareaField";
import { useState } from "react";
import { useOrder } from "@/hooks/useOrder";
import CreateAddressForm from "../address/CreateAddressForm";
import AddressFormFields from "../address/AddressFormFields";
const CheckoutPage = ({ cities = [], addresses = [] }) => {
  const { checkout, loading, paymentError } = useOrder();

  const [mode, setMode] = useState(null);

  const hasAddresses = addresses.length > 0;
  const effectiveMode = mode ?? (hasAddresses ? "select" : "new");

  return (
    <div className="min-h-dvh bg-slate-50/70 py-8 md:py-12">
      <Formik
        enableReinitialize
        initialValues={{
          name: "",
          mobile: "",
          address_id: hasAddresses
            ? (addresses.find((a) => a.is_default)?.id ??
              addresses[0]?.id ??
              "")
            : "",
          new_address: {
            state_id: "",
            city_id: "",
            address: "",
            plaque: "",
            unit: "",
            postal_code: "",
            title: "",
            is_default: false,
          },
          payment_method: "online",
          notes: "",
        }}
        onSubmit={async (values, { setErrors }) => {
          const payload = { ...values };
          if (effectiveMode === "select") {
            delete payload.new_address;
          } else {
            delete payload.address_id;
          }

          await checkout({ data: payload, setErrors });
        }}
      >
        {({ values, setFieldValue }) => {
          return (
            <Form className="max-w-4xl mx-auto px-4">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                      تکمیل سفارش
                    </h1>

                    <p className="text-sm text-slate-500 mt-1">
                      اطلاعات ارسال سفارش خود را وارد کنید
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                {/* Delivery Information */}
                <div className="rounded-3xl border border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm overflow-hidden">
                  <div className="px-5 md:px-7 py-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <circle cx="12" cy="8" r="3" />
                          <path
                            d="M5 21a7 7 0 0 1 14 0"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div>
                        <h2 className="font-bold text-slate-900">
                          اطلاعات گیرنده
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          اطلاعات شخص دریافت‌کننده سفارش
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 md:p-7 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <TextField
                      name="name"
                      label="نام و نام خانوادگی"
                      required
                    />

                    <TextField name="mobile" label="شماره موبایل" required />
                  </div>
                </div>

                {/* Address */}
                <div className="rounded-3xl border border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm overflow-hidden">
                  <div className="px-5 md:px-7 py-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path
                            d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </div>

                      <div>
                        <h2 className="font-bold text-slate-900">آدرس تحویل</h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          سفارش به این آدرس ارسال خواهد شد
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 md:p-7">
                    {/* Address mode */}
                    {hasAddresses && (
                      <div className="mb-6 p-1.5 bg-slate-100/80 rounded-2xl flex gap-1">
                        <button
                          type="button"
                          onClick={() => setMode("select")}
                          className={`
                            flex-1 h-11 rounded-xl text-sm font-medium transition-all
                            ${
                              effectiveMode === "select"
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-800"
                            }
                          `}
                        >
                          آدرس‌های من
                        </button>

                        <button
                          type="button"
                          onClick={() => setMode("new")}
                          className={`
                            flex-1 h-11 rounded-xl text-sm font-medium transition-all
                            ${
                              effectiveMode === "new"
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-800"
                            }
                          `}
                        >
                          آدرس جدید
                        </button>
                      </div>
                    )}

                    {/* Saved addresses */}
                    {hasAddresses && effectiveMode === "select" && (
                      <div className="space-y-3">
                        {addresses.map((addr) => {
                          const selected =
                            String(values.address_id) === String(addr.id);

                          return (
                            <label
                              key={addr.id}
                              className={`
                                    relative flex items-start gap-4 p-4 md:p-5
                                    rounded-2xl border cursor-pointer
                                    transition-all duration-200
                                    ${
                                      selected
                                        ? "border-primary bg-primary/[0.035] shadow-sm"
                                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
                                    }
                                  `}
                            >
                              {/* Radio */}
                              <div className="pt-0.5">
                                <input
                                  type="radio"
                                  name="address_id"
                                  value={addr.id}
                                  checked={selected}
                                  onChange={() =>
                                    setFieldValue("address_id", addr.id)
                                  }
                                  className="sr-only"
                                />

                                <div
                                  className={`
                                        w-5 h-5 rounded-full border flex
                                        items-center justify-center transition
                                        ${
                                          selected
                                            ? "border-primary"
                                            : "border-slate-300"
                                        }
                                      `}
                                >
                                  {selected && (
                                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                                  )}
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-semibold text-slate-800">
                                    {addr.title || "آدرس"}
                                  </span>

                                  {addr.is_default && (
                                    <span className="text-[10px] px-2 py-1 rounded-full bg-primary/10 text-primary">
                                      پیش‌فرض
                                    </span>
                                  )}
                                </div>

                                <p className="text-sm leading-7 text-slate-500">
                                  {addr.state?.name}، {addr.city?.name}،{" "}
                                  {addr.address}
                                </p>

                                <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-xs text-slate-400">
                                  <span>پلاک: {addr.plaque}</span>

                                  {addr.unit && <span>واحد: {addr.unit}</span>}

                                  <span>کد پستی: {addr.postal_code}</span>
                                </div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {/* New address */}
                    {effectiveMode === "new" && (
                      <AddressFormFields
                        cities={cities}
                        prefix="new_address."
                      />
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="rounded-3xl border border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm overflow-hidden">
                  <div className="px-5 md:px-7 py-5 border-b border-slate-100">
                    <h2 className="font-bold text-slate-900">توضیحات سفارش</h2>

                    <p className="text-xs text-slate-400 mt-1">
                      در صورت نیاز توضیحات تکمیلی را وارد کنید
                    </p>
                  </div>

                  <div className="p-5 md:p-7">
                    <TextareaField
                      name="notes"
                      label="توضیحات (اختیاری)"
                      rows={3}
                      placeholder="مثلاً زمان مناسب برای تحویل..."
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="rounded-3xl border border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm p-5 md:p-6">
                  {paymentError && (
                    <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
                      {paymentError}
                    </div>
                  )}

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-slate-400 text-center sm:text-right">
                      با ثبت سفارش، اطلاعات واردشده برای ارسال سفارش استفاده
                      خواهد شد.
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="
                      w-full sm:w-auto min-w-[190px]
                      h-12 px-7 rounded-2xl
                      bg-primary text-white
                      font-semibold
                      shadow-lg shadow-primary/20
                      hover:shadow-xl hover:shadow-primary/25
                      hover:-translate-y-0.5
                      active:translate-y-0
                      transition-all duration-200
                      disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0
                    "
                    >
                      {loading
                        ? "در حال انتقال به درگاه پرداخت..."
                        : "ثبت و ادامه سفارش"}
                    </button>
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default CheckoutPage;
