import Link from "next/link";
import { ArrowLeft, Camera, Phone, Send } from "lucide-react";

export const metadata = {
  title: "تماس با ما | خوابینه",
  description:
    "ارتباط با خوابینه و ثبت سفارش اختصاصی کالای خواب از طریق تلگرام، اینستاگرام و تلفن.",
};

const channels = [
  {
    title: "تلگرام",
    value: "@khabine_ir",
    hint: "پیام بدهید و سفارش ثبت کنید",
    href: "https://t.me/khabine_ir",
    icon: Send,
    external: true,
  },
  {
    title: "اینستاگرام",
    value: "khabine.ir",
    hint: "نمونه‌کارها را ببینید و دایرکت بدهید",
    href: "https://instagram.com/khabine.ir",
    icon: Camera,
    external: true,
  },
  {
    title: "تماس تلفنی",
    value: "۰۹۲۳ ۲۵۸ ۵۹۹۱",
    hint: "برای پرسش و مشاوره تماس بگیرید",
    href: "tel:+989232585991",
    icon: Phone,
  },
];

const orderSteps = [
  {
    title: "ایده‌تان را بفرستید",
    text: "در تلگرام یا اینستاگرام به ما پیام دهید و اگر طرح یا عکسی در ذهن دارید، همان را ارسال کنید.",
  },
  {
    title: "مشخصات را انتخاب کنیم",
    text: "ابعاد، جنس پارچه، رنگ و جزئیات دوخت را با هم مشخص می‌کنیم.",
  },
  {
    title: "تأیید و آماده‌سازی",
    text: "قیمت و زمان آماده‌سازی را اعلام می‌کنیم و پس از تأیید شما، کار دوخت آغاز می‌شود.",
  },
];

const externalProps = { target: "_blank", rel: "noopener noreferrer" };

export default function ContactPage() {
  return (
    <div dir="rtl" className="mx-auto max-w-5xl space-y-12 px-4 py-10 md:py-16">
      <header className="rounded-3xl bg-primary px-6 py-10 text-center text-white md:px-14 md:py-16">
        <h1 className="text-2xl font-bold md:text-4xl">
          خوابینه؛ خانه‌ی خواب آرام
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/85 md:text-base md:leading-9">
          هر روزِ خوب از یک خواب خوب شروع می‌شود. در خوابینه، کالای خواب و
          منسوجات خانگی را با توجه به لطافت پارچه، ظرافت دوخت و زیبایی طرح عرضه
          می‌کنیم تا اتاق خواب شما همان‌جایی باشد که دلتان می‌خواهد به آن
          برگردید. از انتخاب‌های آماده‌ی فروشگاه تا سفارشی که دقیقاً به اندازه و
          سلیقه‌ی شما دوخته می‌شود، در کنارتان هستیم.
        </p>
      </header>

      <section aria-labelledby="channels-title">
        <h2 id="channels-title" className="mb-5 text-xl font-bold text-primary">
          راه‌های ارتباط با ما
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(
            ({ title, value, hint, href, icon: Icon, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? externalProps : {})}
                  className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center transition hover:border-primary hover:shadow-lg focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={22} />
                  </span>
                  <span className="mt-4 font-bold text-slate-800">{title}</span>
                  <bdi
                    dir="ltr"
                    className="mt-2 text-sm font-semibold text-primary"
                  >
                    {value}
                  </bdi>
                  <span className="mt-2 text-xs leading-6 text-slate-500">
                    {hint}
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </section>

      <section
        aria-labelledby="custom-title"
        className="rounded-3xl bg-slate-50 p-6 md:p-10"
      >
        <h2 id="custom-title" className="text-xl font-bold text-primary">
          سفارش اختصاصی از تلگرام و اینستاگرام
        </h2>
        <p className="mt-3 text-sm leading-8 text-slate-600">
          اندازه‌ی تخت یا سلیقه‌ی شما خاص است؟ محصول دلخواهتان را می‌توانید
          مستقیماً از طریق تلگرام یا دایرکت اینستاگرام سفارش دهید.
        </p>

        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {orderSteps.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {(index + 1).toLocaleString("fa-IR")}
              </span>
              <h3 className="mt-4 font-bold text-slate-800">{step.title}</h3>
              <p className="mt-2 text-xs leading-7 text-slate-500">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://t.me/khabine_ir"
            {...externalProps}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white hover:opacity-90"
          >
            <Send size={18} />
            سفارش در تلگرام
          </a>
          <a
            href="https://ig.me/m/khabine.ir"
            {...externalProps}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border border-primary px-6 text-sm font-semibold text-primary hover:bg-primary/5"
          >
            <Camera size={18} />
            سفارش در اینستاگرام
          </a>
          <Link
            href="/custom-products"
            className="flex h-12 items-center justify-center gap-2 px-4 text-sm text-slate-600 hover:text-primary"
          >
            یا سفارش اختصاصی در سایت
            <ArrowLeft size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
