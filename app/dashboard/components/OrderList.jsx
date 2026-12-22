import Link from "next/link";
import { Package, ChevronLeft, Inbox } from "lucide-react";
import ShowImage from "@/common/image/ShowImage";

/* ------------------------------------------------------------------ */
/*  Shared maps — keep in sync with OrderDetail.jsx                    */
/* ------------------------------------------------------------------ */

const ORDER_STATUS_MAP = {
  unpaid: {
    label: "در انتظار پرداخت",
    dot: "bg-scale-500",
    text: "text-scale-700",
    bg: "bg-scale-50",
  },
  pending: {
    label: "در انتظار بررسی",
    dot: "bg-amber-500",
    text: "text-amber-700",
    bg: "bg-amber-50",
  },
  paid: {
    label: "در حال آماده‌سازی",
    dot: "bg-blue-500",
    text: "text-blue-700",
    bg: "bg-blue-50",
  },
  shipped: {
    label: "ارسال شده",
    dot: "bg-[#F5820A]",
    text: "text-[#F5820A]",
    bg: "bg-orange-50",
  },
  delivered: {
    label: "تحویل داده شده",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  cancelled: {
    label: "لغو شده",
    dot: "bg-rose-500",
    text: "text-rose-700",
    bg: "bg-rose-50",
  },
};
const FILTER_TABS = [
  { value: "all", label: "همه" },
  { value: "pending", label: "در انتظار پرداخت" },
  { value: "paid", label: "پرداخت شده" },
  { value: "processing", label: "در حال پردازش" },
  { value: "packed", label: "بسته‌بندی شده" },
  { value: "shipped", label: "ارسال شده" },
  { value: "delivered", label: "تحویل داده شده" },
  { value: "cancelled", label: "لغو شده" },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const toToman = (value) =>
  `${Number(value || 0).toLocaleString("fa-IR")} تومان`;

const toPersianDate = (iso) =>
  iso
    ? new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(
        new Date(iso),
      )
    : "—";

const orderCode = (id) => `ORD-${String(id).padStart(6, "0")}`;

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

function StatusChip({ value }) {
  const s = ORDER_STATUS_MAP[value] ?? {
    label: "نامشخص",
    dot: "bg-slate-400",
    text: "text-slate-600",
    bg: "bg-slate-50",
  };
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${s.bg} ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

function ItemThumbnails({ items }) {
  const visible = items.slice(0, 3);
  const remaining = items.length - visible.length;

  return (
    <div dir="ltr" className="flex shrink-0 items-center -space-x-3">
      {visible.map((item, i) => {
        const url = item?.snapshot?.image?.currentImage ?? null;
        return (
          <div
            key={item.id ?? i}
            className="relative h-12 w-12 overflow-hidden rounded-xl ring-2 ring-white"
            style={{ zIndex: visible.length - i }}
          >
            {url ? (
              <ShowImage
                src={url}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-300">
                <Package size={16} strokeWidth={1.5} />
              </div>
            )}
          </div>
        );
      })}
      {remaining > 0 && (
        <div
          className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E2468]/5 text-[11px] font-medium text-[#1E2468] ring-2 ring-white"
          style={{ zIndex: 0 }}
        >
          +{remaining.toLocaleString("fa-IR")}
        </div>
      )}
    </div>
  );
}

function FilterTabs({ active }) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
      {FILTER_TABS.map((tab) => {
        const isActive = active === tab.value;
        const href =
          tab.value === "all"
            ? "/dashboard/orders"
            : `/dashboard/orders?status=${tab.value}`;
        return (
          <Link
            key={tab.value}
            href={href}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
              isActive
                ? "bg-[#1E2468] text-white"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-[#1E2468]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}

function OrderRow({ order }) {
  const itemCount = order.items?.length ?? 0;

  return (
    <Link
      href={`/dashboard/orders/${order.id}`}
      className="neu-raised group flex flex-col gap-4 rounded-2xl bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg md:flex-row md:items-center md:gap-6 md:p-6"
    >
      <ItemThumbnails items={order.items ?? []} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span dir="ltr" className="text-xs font-medium text-slate-400">
            {orderCode(order.id)}
          </span>
          <StatusChip value={order.order_status} />
        </div>
        <p className="mt-1.5 text-sm text-slate-500">
          {itemCount.toLocaleString("fa-IR")} کالا ·{" "}
          {toPersianDate(order.created_at)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 md:justify-end md:border-t-0 md:pt-0">
        <span className="text-base font-semibold text-[#1E2468] md:text-lg">
          {toToman(order.total_price)}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition group-hover:bg-[#1E2468] group-hover:text-white">
          <ChevronLeft size={16} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="neu-raised flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-20 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1E2468]/5 text-[#1E2468]">
        <Inbox size={22} strokeWidth={1.5} />
      </span>
      <h3 className="text-base font-semibold text-slate-800">
        هنوز سفارشی ثبت نکرده‌اید
      </h3>
      <p className="mt-1.5 max-w-xs text-sm text-slate-500">
        سفارش‌های شما پس از خرید در همین‌جا نمایش داده می‌شوند.
      </p>
      <Link
        href="/products"
        className="btn-primary mt-6 inline-flex items-center rounded-full px-6 py-2.5 text-sm font-medium"
      >
        مشاهده محصولات
      </Link>
    </div>
  );
}

function Pagination({ currentPage, totalPages, status }) {
  if (totalPages <= 1) return null;

  const hrefFor = (page) => {
    const params = new URLSearchParams();
    if (status && status !== "all") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return `/dashboard/orders${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="mt-8 flex items-center justify-center gap-1.5">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={hrefFor(page)}
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition ${
            page === currentPage
              ? "bg-[#1E2468] text-white"
              : "text-slate-500 hover:bg-white hover:text-[#1E2468]"
          }`}
        >
          {page.toLocaleString("fa-IR")}
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function OrdersList({
  orders = [],
  activeStatus = "all",
  currentPage = 1,
  totalPages = 1,
}) {
  return (
    <div
      dir="rtl"
      className="min-h-dvh bg-[#FAF8F3] px-4 py-8 md:px-8 lg:py-12"
    >
      <div className="mx-auto max-w-4xl">
        {/* ---------------- Header ---------------- */}
        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-[#1E2468] md:text-3xl">
            سفارش‌های من
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            پیگیری وضعیت و تاریخچه خریدهای شما
          </p>
        </div>

        <div className="mb-6">
          <FilterTabs active={activeStatus} />
        </div>

        {/* ---------------- List ---------------- */}
        {orders.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="space-y-3">
              {orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              status={activeStatus}
            />
          </>
        )}
      </div>
    </div>
  );
}
