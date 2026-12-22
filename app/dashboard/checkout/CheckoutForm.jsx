"use client";

import { useState } from "react";
import { Formik, Form, setIn } from "formik";
import { ShoppingCart } from "lucide-react";
import TextField from "@/components/forms/TextField";
import TextareaField from "@/components/forms/TextareaField";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartContext } from "@/context/CartContext";
import { useOrder } from "@/hooks/useOrder";
import AddressFormFields from "../address/AddressFormFields";
import OrderSummary from "./OrderSummary";

const steps = [
  { title: "آدرس", subtitle: "اطلاعات گیرنده", icon: "fa-map-marker-alt" },
  { title: "ارسال", subtitle: "انتخاب شرکت حمل", icon: "fa-truck" },
  { title: "پرداخت", subtitle: "بازبینی سفارش", icon: "fa-credit-card" },
];
const LAST_STEP = steps.length - 1;

const shippingOptions = [
  {
    value: "tipax",
    title: "تیپاکس",
    description: "ارسال از طریق شرکت تیپاکس",
    icon: "fa-truck",
  },
  {
    value: "chapar",
    title: "چاپار",
    description: "ارسال از طریق شرکت چاپار",
    icon: "fa-shipping-fast",
  },
];

const toEnglishDigits = (value = "") =>
  String(value)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .trim();

const normalizeMobile = (value) =>
  toEnglishDigits(value)
    .replace(/[\s-]/g, "")
    .replace(/^(\+98|0098)/, "0");

const validateCheckout = (values, mode) => {
  let errors = {};
  const requireField = (path, value, message) => {
    if (!String(value ?? "").trim()) errors = setIn(errors, path, message);
  };

  requireField("name", values.name, "نام و نام خانوادگی را وارد کنید.");

  if (!/^09\d{9}$/.test(normalizeMobile(values.mobile))) {
    errors.mobile = "شماره موبایل معتبر وارد کنید (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).";
  }

  if (mode === "select") {
    requireField("address_id", values.address_id, "یک آدرس انتخاب کنید.");
    return errors;
  }

  const address = values.new_address;
  requireField(
    "new_address.state_id",
    address.state_id,
    "استان را انتخاب کنید.",
  );
  requireField("new_address.city_id", address.city_id, "شهر را انتخاب کنید.");
  requireField("new_address.address", address.address, "نشانی را وارد کنید.");
  requireField("new_address.plaque", address.plaque, "پلاک را وارد کنید.");

  if (!/^\d{10}$/.test(toEnglishDigits(address.postal_code))) {
    errors = setIn(
      errors,
      "new_address.postal_code",
      "کد پستی باید ۱۰ رقم باشد.",
    );
  }

  return errors;
};

// هر دو ساختار «استان‌ها همراه شهرها» و «شهرها همراه استان» پشتیبانی می‌شود
const getLocationNames = (list, stateId, cityId) => {
  // ورودی ممکن است آرایه، { data: [...] } یا null باشد
  const entries = Array.isArray(list) ? list : (list?.data ?? list?.states);

  for (const entry of Array.isArray(entries) ? entries : []) {
    if (Array.isArray(entry.cities)) {
      if (String(entry.id) !== String(stateId)) continue;
      const city = entry.cities.find((c) => String(c.id) === String(cityId));
      return [entry.name, city?.name];
    }
    if (String(entry.id) === String(cityId)) {
      return [entry.state?.name, entry.name];
    }
  }
  return [];
};

const formatAddress = (address, stateName, cityName) =>
  [stateName, cityName, address.address].filter(Boolean).join("، ");

const SectionHeader = ({ title, onEdit }) => (
  <div className="mb-3 flex items-center justify-between">
    <h3 className="font-bold text-slate-800">{title}</h3>
    <button type="button" onClick={onEdit} className="text-xs text-primary">
      ویرایش
    </button>
  </div>
);

const CheckoutPage = ({ cities = [], addresses = [] }) => {
  const { checkout, loading, paymentError } = useOrder();
  const { cart } = useCartContext();

  const [step, setStep] = useState(0);
  const [selectedMode, setMode] = useState(addresses.length ? "select" : "new");

  const hasAddresses = addresses.length > 0;
  const mode = hasAddresses ? selectedMode : "new";

  if (!cart) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        <i className="fa fa-spinner fa-spin ml-2" />
        در حال دریافت سبد خرید...
      </div>
    );
  }

  // هنگام ثبت سفارش ممکن است سبد خالی شود؛ فرم نباید جابه‌جا شود
  if (!loading && !cart.items?.length) {
    return (
      <EmptyState
        icon={<ShoppingCart className="h-7 w-7" />}
        title="سبد خرید شما خالی است"
        description="برای تکمیل سفارش، ابتدا محصولی به سبد خرید اضافه کنید."
        actionLabel="مشاهده محصولات"
        actionHref="/products"
      />
    );
  }

  const goToStep = (next, setTouched) => {
    setTouched({}, false);
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-dvh bg-slate-50/70 py-8 md:py-12">
      <Formik
        initialValues={{
          name: "",
          mobile: "",
          address_id:
            addresses.find((a) => a.is_default)?.id ?? addresses[0]?.id ?? "",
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
          shipping_method: "tipax",
          payment_method: "online",
          notes: "",
        }}
        validate={(values) => validateCheckout(values, mode)}
        onSubmit={async (values, { setErrors, setTouched }) => {
          // دکمه «ادامه» و کلید Enter فقط به مرحله بعد می‌روند
          if (step < LAST_STEP) {
            goToStep(step + 1, setTouched);
            return;
          }

          const payload = { ...values, mobile: normalizeMobile(values.mobile) };

          if (mode === "select") {
            delete payload.new_address;
          } else {
            delete payload.address_id;
            payload.new_address = {
              ...values.new_address,
              postal_code: toEnglishDigits(values.new_address.postal_code),
            };
          }

          // خطاهای لاراول مثل «new_address.city_id» به ساختار Formik تبدیل می‌شوند
          const setServerErrors = (serverErrors = {}) => {
            const entries = Object.entries(serverErrors);
            if (!entries.length) return;

            setErrors(
              entries.reduce(
                (result, [key, value]) =>
                  setIn(result, key, Array.isArray(value) ? value[0] : value),
                {},
              ),
            );

            if (
              entries.some(([key]) => /^(name|mobile|address|new_)/.test(key))
            )
              setStep(0);
          };

          await checkout({ data: payload, setErrors: setServerErrors });
        }}
      >
        {({
          values,
          errors,
          touched,
          setFieldValue,
          setTouched,
          isSubmitting,
        }) => {
          const currentAddress = addresses.find(
            (a) => String(a.id) === String(values.address_id),
          );
          const [stateName, cityName] = getLocationNames(
            cities,
            values.new_address.state_id,
            values.new_address.city_id,
          );
          const reviewAddress =
            mode === "select" ? currentAddress : values.new_address;
          const busy = loading || isSubmitting;

          return (
            <Form noValidate className="mx-auto max-w-4xl px-4">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                  تکمیل سفارش
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  مراحل زیر را تکمیل کنید تا سفارش شما ثبت شود.
                </p>
              </div>

              <ol className="mb-8 flex items-center rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
                {steps.map((item, index) => {
                  const active = step === index;
                  const completed = step > index;

                  return (
                    <li
                      key={item.title}
                      className="flex flex-1 items-center last:flex-none"
                    >
                      <button
                        type="button"
                        disabled={index > step || busy}
                        aria-current={active ? "step" : undefined}
                        onClick={() => goToStep(index, setTouched)}
                        className="flex flex-col items-center gap-2 disabled:cursor-default"
                      >
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                            active
                              ? "bg-primary text-white"
                              : completed
                                ? "bg-primary/10 text-primary"
                                : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          <i className={`fa ${item.icon}`} />
                        </span>
                        <span
                          className={`text-xs font-bold md:text-sm ${
                            active || completed
                              ? "text-slate-900"
                              : "text-slate-400"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="hidden text-[10px] text-slate-400 md:block">
                          {item.subtitle}
                        </span>
                      </button>

                      {index < LAST_STEP && (
                        <span
                          className={`mx-2 h-0.5 mb-6 flex-1 rounded ${
                            completed ? "bg-primary" : "bg-slate-100"
                          }`}
                        />
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="rounded-3xl border border-slate-200/70 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-5 md:px-7">
                  <h2 className="font-bold text-slate-900">
                    {
                      [
                        "اطلاعات گیرنده و آدرس تحویل",
                        "نحوه ارسال مرسوله",
                        "بررسی نهایی سفارش",
                      ][step]
                    }
                  </h2>
                </div>

                {step === 0 && (
                  <div className="space-y-6 p-5 md:p-7">
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextField
                        name="name"
                        label="نام و نام خانوادگی"
                        required
                      />
                      <TextField
                        name="mobile"
                        label="شماره موبایل"
                        inputMode="tel"
                        required
                      />
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="mb-4 text-sm font-bold text-slate-800">
                        آدرس تحویل سفارش
                      </h3>

                      {hasAddresses && (
                        <div className="mb-5 flex gap-2 rounded-xl bg-slate-100 p-1.5">
                          {[
                            ["select", "آدرس‌های من"],
                            ["new", "آدرس جدید"],
                          ].map(([value, label]) => (
                            <button
                              key={value}
                              type="button"
                              aria-pressed={mode === value}
                              onClick={() => {
                                setTouched({}, false);
                                setMode(value);
                              }}
                              className={`flex-1 rounded-lg py-3 text-sm font-medium transition ${
                                mode === value
                                  ? "bg-white text-primary shadow-sm"
                                  : "text-slate-500"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      )}

                      {mode === "select" ? (
                        <div className="space-y-3">
                          {addresses.map((addr) => {
                            const selected =
                              String(values.address_id) === String(addr.id);

                            return (
                              <label
                                key={addr.id}
                                className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${
                                  selected
                                    ? "border-primary bg-primary/[0.035]"
                                    : "border-slate-200 hover:border-slate-300"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="address_id"
                                  checked={selected}
                                  onChange={() =>
                                    setFieldValue("address_id", addr.id)
                                  }
                                  className="mt-1 accent-primary"
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="mb-2 block text-sm font-bold text-slate-800">
                                    {addr.title || "آدرس"}
                                    {Boolean(addr.is_default) && (
                                      <span className="mr-2 rounded-full bg-primary/10 px-2 py-1 text-[10px] text-primary">
                                        پیش‌فرض
                                      </span>
                                    )}
                                  </span>
                                  <span className="block text-sm leading-7 text-slate-500">
                                    {formatAddress(
                                      addr,
                                      addr.state?.name,
                                      addr.city?.name,
                                    )}
                                  </span>
                                  <span className="mt-2 block text-xs text-slate-400">
                                    پلاک: {addr.plaque}
                                    {addr.unit ? ` | واحد: ${addr.unit}` : ""}
                                  </span>
                                  <span className="mt-1 block text-xs text-slate-400">
                                    کد پستی: {addr.postal_code}
                                  </span>
                                </span>
                              </label>
                            );
                          })}
                          {touched.address_id && errors.address_id && (
                            <p role="alert" className="text-xs text-red-600">
                              {errors.address_id}
                            </p>
                          )}
                        </div>
                      ) : (
                        <AddressFormFields
                          cities={cities}
                          prefix="new_address."
                        />
                      )}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4 p-5 md:p-7">
                    {shippingOptions.map((option) => {
                      const selected = values.shipping_method === option.value;

                      return (
                        <label
                          key={option.value}
                          className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                            selected
                              ? "border-primary bg-primary/[0.035]"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="shipping_method"
                            checked={selected}
                            onChange={() =>
                              setFieldValue("shipping_method", option.value)
                            }
                            className="accent-primary"
                          />
                          <i
                            className={`fa ${option.icon} text-xl text-slate-600`}
                          />
                          <span className="flex-1">
                            <span className="block font-bold text-slate-800">
                              {option.title}
                            </span>
                            <span className="mt-1 block text-xs text-slate-400">
                              {option.description}
                            </span>
                          </span>
                        </label>
                      );
                    })}

                    <p className="rounded-xl bg-amber-50 p-4 text-xs leading-7 text-amber-800">
                      هزینه ارسال بر اساس تعرفه شرکت حمل محاسبه می‌شود. زمان
                      تحویل نیز به مقصد و شرایط شرکت حمل بستگی دارد.
                    </p>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6 p-5 md:p-7">
                    <OrderSummary cart={cart} />

                    <section>
                      <SectionHeader
                        title="گیرنده و آدرس تحویل"
                        onEdit={() => goToStep(0, setTouched)}
                      />
                      <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-8 text-slate-600">
                        <p>
                          {values.name}، {values.mobile}
                        </p>
                        {reviewAddress && (
                          <>
                            <p>
                              {formatAddress(
                                reviewAddress,
                                mode === "select"
                                  ? reviewAddress.state?.name
                                  : stateName,
                                mode === "select"
                                  ? reviewAddress.city?.name
                                  : cityName,
                              )}
                            </p>
                            <p>
                              پلاک: {reviewAddress.plaque}
                              {reviewAddress.unit
                                ? ` | واحد: ${reviewAddress.unit}`
                                : ""}
                            </p>
                            <p>کد پستی: {reviewAddress.postal_code}</p>
                          </>
                        )}
                      </div>
                    </section>

                    <section>
                      <SectionHeader
                        title="روش ارسال"
                        onEdit={() => goToStep(1, setTouched)}
                      />
                      <p className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">
                        {
                          shippingOptions.find(
                            (o) => o.value === values.shipping_method,
                          )?.title
                        }
                      </p>
                    </section>

                    <TextareaField
                      name="notes"
                      label="توضیحات سفارش (اختیاری)"
                      rows={3}
                      placeholder="توضیحات تکمیلی سفارش..."
                    />

                    {paymentError && (
                      <p
                        role="alert"
                        className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
                      >
                        {paymentError}
                      </p>
                    )}

                    <p className="text-xs leading-7 text-slate-500">
                      با انتخاب پرداخت، سفارش شما ثبت شده و برای پرداخت آنلاین
                      به درگاه بانکی منتقل خواهید شد.
                    </p>
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
                  {step > 0 ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => goToStep(step - 1, setTouched)}
                      className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      <i className="fa fa-arrow-right" />
                      مرحله قبل
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">
                      اطلاعات سفارش خود را با دقت وارد کنید.
                    </span>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    // دوبار کلیک روی «ادامه» نباید سفارش را ثبت کند
                    onClick={(e) => e.detail > 1 && e.preventDefault()}
                    className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {step < LAST_STEP ? (
                      "ادامه"
                    ) : busy ? (
                      <>
                        <i className="fa fa-spinner fa-spin" />
                        در حال انتقال به درگاه...
                      </>
                    ) : (
                      "پرداخت و ثبت سفارش"
                    )}
                    <i className="fa fa-arrow-left" />
                  </button>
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
