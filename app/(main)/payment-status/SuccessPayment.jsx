import Link from "next/link";

const VIEWS = {
  paid: {
    title: "پرداخت با موفقیت انجام شد",
    icon: "✓",
    color: "text-green-600",
  },
  failed: { title: "پرداخت ناموفق بود", icon: "✕", color: "text-red-600" },
  pending: {
    title: "پرداخت در انتظار تأیید است",
    icon: "…",
    color: "text-[#F5820A]",
  },
};

const ERRORS = {
  unauthorized: "برای دیدن وضعیت پرداخت وارد حساب خود شوید.",
  not_found: "تراکنشی با این مشخصات پیدا نشد.",
  server: "دریافت وضعیت پرداخت ممکن نشد، کمی بعد دوباره تلاش کنید.",
};

const formatDate = (value) =>
  new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tehran",
  }).format(new Date(value));

export default function SuccessPayment({ payment }) {
  console.log(payment);
  const view = VIEWS[payment.status] ?? VIEWS.pending;

  const rows = [
    ["شماره سفارش", payment.order_id],
    ["مبلغ", `${Number(payment.amount).toLocaleString("fa-IR")} تومان`],
    ["کد پیگیری", payment.ref_id],
    ["شماره کارت", payment.card_pan],
    ["شناسه تراکنش", payment.authority],
    ["تاریخ", formatDate(payment.updated_at)],
  ].filter(([, value]) => value);

  return (
    <Card>
      <div className={`text-5xl ${view.color}`}>{view.icon}</div>
      <h1 className="mt-3 text-xl font-bold text-[#1E2468]">{view.title}</h1>

      <dl className="mt-6 space-y-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-gray-500">{label}</dt>
            <dd dir="auto" className="font-medium break-all">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <Link href="/dashboard/orders" className="btn-primary mt-8 inline-block">
        مشاهده سفارش‌ها
      </Link>
    </Card>
  );
}

function Card({ children }) {
  return (
    <div className="min-h-dvh flex items-center justify-center p-4">
      <div className="neu-raised w-full max-w-md rounded-2xl p-6 text-center">
        {children}
      </div>
    </div>
  );
}
