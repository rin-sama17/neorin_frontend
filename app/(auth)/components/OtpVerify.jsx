"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ClipboardPaste } from "lucide-react";
import { useAuth } from "@/(auth)/service/auth";

import toast from "react-hot-toast";
const OTP_LENGTH = 4;
const RESEND_SECONDS = 120;

const normalizeDigits = (str = "") =>
  str
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

// برای تایپ: فقط رقم، حداکثر ۴ تا
const sanitize = (str = "") =>
  normalizeDigits(str).replace(/\D/g, "").slice(0, OTP_LENGTH);

// برای paste/کلیپ‌بورد: اولین عدد ۴ رقمیِ مستقل در متن (مثلاً کل پیامک)
const extractOtp = (text = "") => {
  const match = normalizeDigits(text).match(
    new RegExp(`(?<!\\d)\\d{${OTP_LENGTH}}(?!\\d)`),
  );
  return match ? match[0] : null;
};

const formatTime = (s) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`.replace(
    /\d/g,
    (d) => "۰۱۲۳۴۵۶۷۸۹"[d],
  );

const OtpVerify = ({ mobile, token, setMessage, setError, setToken }) => {
  const { register, otp } = useAuth({ middleware: "guest" });

  const [code, setCode] = useState("");
  const [errors, setErrors] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputRef = useRef(null);
  const submittingRef = useRef(false);

  const isResendDisabled = timeLeft > 0;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // شمارش معکوس ارسال مجدد
  useEffect(() => {
    if (timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft]);

  // خواندن خودکار کد از پیامک (Android Chrome)
  // پیامک باید به این شکل تمام شود:  @your-domain.com #1234
  useEffect(() => {
    if (typeof window === "undefined" || !("OTPCredential" in window)) return;

    const ac = new AbortController();
    navigator.credentials
      .get({ otp: { transport: ["sms"] }, signal: ac.signal })
      .then((cred) => {
        const value = extractOtp(cred?.code) ?? sanitize(cred?.code);
        if (value) setCode(value);
      })
      .catch(() => {});

    return () => ac.abort();
  }, []);

  // خطاهای ارسال مجدد کد
  useEffect(() => {
    if (errors?.length) errors.forEach((m) => toast.error(m));
  }, [errors]);

  const submit = useCallback(
    async (value) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmitting(true);

      const toastId = toast.loading("در حال بررسی کد...");
      let failed = false;

      try {
        await register({
          token,
          mobile,
          otp: value,
          setError: (msg) => {
            setError(msg);
            if (!msg) return;
            failed = true;
            const text =
              typeof msg === "string"
                ? msg
                : msg?.message || "کد وارد شده نادرست است";
            toast.error(text, { id: toastId });
          },
        });

        if (!failed) toast.success("شماره‌ی شما تأیید شد", { id: toastId });
      } catch {
        toast.error("خطا در ارتباط با سرور، دوباره تلاش کنید", { id: toastId });
        failed = true;
      } finally {
        submittingRef.current = false;
        setIsSubmitting(false);
        if (failed) {
          setCode("");
          inputRef.current?.focus();
        }
      }
    },
    [register, token, mobile, setError],
  );

  // ارسال خودکار با کامل شدن کد
  useEffect(() => {
    if (code.length === OTP_LENGTH) submit(code);
  }, [code, submit]);

  const handleChange = (e) => {
    if (isSubmitting) return;
    setCode(sanitize(e.target.value));
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    const value = extractOtp(text) ?? sanitize(text);
    if (value.length === OTP_LENGTH) setCode(value);
    else toast.error("کد ۴ رقمی در متن پیدا نشد");
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const value = extractOtp(text);
      if (value) {
        setCode(value);
      } else {
        toast.error("کد ۴ رقمی در کلیپ‌بورد پیدا نشد");
      }
    } catch {
      toast.error("اجازه‌ی دسترسی به کلیپ‌بورد داده نشد");
    }
  };

  const handleResend = () => {
    if (isResendDisabled) return;
    otp({ mobile, setErrors, setMessage, setToken });
    setError("");
    setCode("");
    setTimeLeft(RESEND_SECONDS);
    toast.success("کد جدید ارسال شد");
    inputRef.current?.focus();
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">تایید شماره موبایل</h1>
      <p className="text-sm text-gray-600 mb-6">
        پیامکی حاوی کد فعالسازی به شماره {mobile} ارسال کرده ایم
      </p>

      <input
        ref={inputRef}
        type="text"
        name="otp"
        dir="ltr"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        value={code}
        disabled={isSubmitting}
        placeholder="••••"
        aria-label="کد تایید"
        onChange={handleChange}
        onPaste={handlePaste}
        className="w-56 h-16 mb-3 text-center text-2xl font-bold tracking-[0.75em] ps-[0.75em] border border-gray-400 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-60"
      />

      <button
        type="button"
        onClick={handlePasteFromClipboard}
        disabled={isSubmitting}
        className="mb-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-60"
      >
        <ClipboardPaste className="size-4" />
        چسباندن از کلیپ‌بورد
      </button>

      <button
        type="button"
        onClick={() => {
          setToken("");
          setMessage("");
        }}
        className="text-sm text-gray-600 hover:text-gray-900"
      >
        ویرایش شماره
      </button>

      <div className="text-sm text-slate-500 mt-2">
        کد تایید را دریافت نکرده اید؟
        <button
          type="button"
          disabled={isResendDisabled}
          onClick={handleResend}
          className="font-medium mr-2 text-indigo-500 hover:text-indigo-600 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          {isResendDisabled
            ? `ارسال مجدد تا ${formatTime(timeLeft)}`
            : "ارسال مجدد"}
        </button>
      </div>

      <button
        type="button"
        disabled={isSubmitting || code.length !== OTP_LENGTH}
        onClick={() => submit(code)}
        className="w-full my-4 btn btn-primary disabled:opacity-60"
      >
        {isSubmitting ? "در حال بررسی..." : "تایید شماره موبایل"}
      </button>
    </div>
  );
};

export default OtpVerify;
