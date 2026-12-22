"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  MapPin,
  CreditCard,
  Truck,
  Copy,
  Check,
  ArrowRight,
  StickyNote,
} from "lucide-react";
import ShowImage from "@/common/image/ShowImage";

const tone = (label, color) => ({ label, className: color });

const ORDER_STATUS = {
  pending: tone("در انتظار پرداخت", "bg-amber-50 text-amber-700"),
  paid: tone("پرداخت شده", "bg-emerald-50 text-emerald-700"),
  processing: tone("در حال آماده‌سازی", "bg-blue-50 text-blue-700"),
  shipped: tone("ارسال شده", "bg-orange-50 text-[#F5820A]"),
  delivered: tone("تحویل داده شده", "bg-emerald-50 text-emerald-700"),
  cancelled: tone("لغو شده", "bg-rose-50 text-rose-700"),
};

const PAYMENT_STATUS = {
  paid: "موفق",
  pending: "در انتظار تأیید",
  failed: "ناموفق",
};

const toFa = (value) => Number(value || 0).toLocaleString("fa-IR");
const toToman = (value) => `${toFa(value)} تومان`;

const toDate = (iso) =>
  iso
    ? new Intl.DateTimeFormat("fa-IR", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "Asia/Tehran",
      }).format(new Date(iso))
    : "—";

function Card({ icon: Icon, title, children }) {
  return (
    <section className="neu-raised rounded-2xl bg-white p-6">
      <h2 className="mb-5 flex items-center gap-2 text-[15px] font-semibold text-[#1E2468]">
        <Icon size={17} strokeWidth={1.75} />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ label, value, ltr = false }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 text-sm">
      <span className="text-slate-500">{label}</span>
      <span
        dir={ltr ? "ltr" : undefined}
        className="break-all font-medium text-slate-700"
      >
        {value}
      </span>
    </div>
  );
}

function Item({ item }) {
  const { snapshot, quantity, unit_price, total_price } = item;
  // مسیرها با بک‌اسلش ویندوزی ذخیره شده‌اند
  const image = snapshot?.image?.currentImage?.replaceAll("\\", "/");
  const size = snapshot?.size;

  const chips = [
    size?.name && `سایز: ${size.name}`,
    !size?.name &&
      size?.width &&
      size?.height &&
      `ابعاد: ${toFa(size.width)} × ${toFa(size.height)}`,
    ...(snapshot?.fabrics ?? []).map((f) => `پارچه: ${f?.name ?? f}`),
    ...(snapshot?.attributes ?? []).map(
      (a) => `${a?.name ?? a?.key}: ${a?.value}`,
    ),
  ].filter(Boolean);

  return (
    <div className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-300">
        {image ? (
          <ShowImage
            src={image}
            alt={snapshot?.title ?? "محصول"}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <Package size={22} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap justify-between gap-2">
          <h3 className="text-sm font-medium text-slate-800">
            {snapshot?.title ?? "بدون عنوان"}
          </h3>
          <span className="text-sm font-semibold text-[#1E2468]">
            {toToman(total_price)}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {chips.map((chip, i) => (
            <span
              key={i}
              className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600"
            >
              {chip}
            </span>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {toFa(quantity)} عدد × {toToman(unit_price)}
        </p>
      </div>
    </div>
  );
}

export default function OrderDetail({ order: response }) {
  const [copied, setCopied] = useState(false);
  const order = response?.data ?? response;

  if (!order) return null;

  const { payment, items = [], shipping_address_snapshot: addr } = order;
  const orderCode = `ORD-${String(order.id).padStart(6, "0")}`;
  const status =
    ORDER_STATUS[order.order_status] ??
    tone("نامشخص", "bg-slate-50 text-slate-600");
  const reference = payment?.ref_id ?? payment?.gateway_response?.refNumber;

  const copy = async () => {
    await navigator.clipboard.writeText(orderCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div dir="rtl" className="min-h-dvh bg-[#FAF8F3] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#1E2468]"
        >
          <ArrowRight size={14} />
          بازگشت به سفارش‌ها
        </Link>

        <header className="mb-8 mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <button
              onClick={copy}
              className="flex items-center gap-2 text-xs text-slate-400"
              aria-label="کپی کد سفارش"
            >
              <span dir="ltr">{orderCode}</span>
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
            <h1 className="mt-2 text-2xl font-semibold text-[#1E2468]">
              سفارش شما
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              ثبت‌شده در {toDate(order.created_at)}
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${status.className}`}
          >
            {status.label}
          </span>
        </header>

        <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
          <div className="space-y-6 lg:col-span-2">
            <Card icon={Package} title={`اقلام سفارش (${toFa(items.length)})`}>
              <div className="divide-y divide-slate-100">
                {items.map((item) => (
                  <Item key={item.id} item={item} />
                ))}
              </div>
            </Card>

            {addr && (
              <Card icon={MapPin} title="آدرس ارسال">
                <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                  {addr.title && (
                    <p className="font-medium text-slate-800">{addr.title}</p>
                  )}
                  <p>
                    {[addr.state, addr.city, addr.address]
                      .filter(Boolean)
                      .join("، ")}
                  </p>
                  <p className="text-xs text-slate-500">
                    {[
                      addr.plaque && `پلاک ${addr.plaque}`,
                      addr.unit && `واحد ${addr.unit}`,
                      addr.postal_code && `کد پستی ${addr.postal_code}`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </Card>
            )}

            {order.notes && (
              <Card icon={StickyNote} title="یادداشت سفارش">
                <p className="text-sm text-slate-600">{order.notes}</p>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card icon={CreditCard} title="خلاصه سفارش">
              <Row label="جمع اقلام" value={toToman(order.subtotal)} />
              {order.discount > 0 && (
                <Row label="تخفیف" value={`− ${toToman(order.discount)}`} />
              )}
              <Row
                label="هزینه ارسال"
                value={
                  order.shipping_price > 0
                    ? toToman(order.shipping_price)
                    : "پس  کرایه"
                }
              />
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-700">مبلغ نهایی</span>
                <span className="text-xl font-semibold text-[#F5820A]">
                  {toToman(order.total_price)}
                </span>
              </div>
            </Card>

            <Card icon={Truck} title="پرداخت و ارسال">
              {payment && (
                <>
                  <Row
                    label="وضعیت پرداخت"
                    value={PAYMENT_STATUS[payment.status] ?? "نامشخص"}
                  />
                  {reference && <Row label="کد پیگیری" value={reference} ltr />}
                  {payment.authority && (
                    <Row label="شناسه تراکنش" value={payment.authority} ltr />
                  )}
                  <Row label="زمان پرداخت" value={toDate(payment.updated_at)} />
                </>
              )}
              <Row
                label="کد رهگیری مرسوله"
                value={order.tracking_code ?? "پس از ارسال ثبت می‌شود"}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
