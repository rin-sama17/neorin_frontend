'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Package,
  MapPin,
  CreditCard,
  Truck,
  Copy,
  Check,
  ArrowRight,
  StickyNote,
} from 'lucide-react';
import ShowImage from '@/common/image/ShowImage';

/* ------------------------------------------------------------------ */
/*  Static labels & style maps — keep these in sync with the backend   */
/* ------------------------------------------------------------------ */

const ORDER_STATUS_MAP = {
  pending: {
    label: 'در انتظار بررسی',
    dot: 'bg-amber-500',
    text: 'text-amber-700',
    bg: 'bg-amber-50',
  },
  processing: {
    label: 'در حال آماده‌سازی',
    dot: 'bg-blue-500',
    text: 'text-blue-700',
    bg: 'bg-blue-50',
  },
  shipped: {
    label: 'ارسال شده',
    dot: 'bg-[#F5820A]',
    text: 'text-[#F5820A]',
    bg: 'bg-orange-50',
  },
  delivered: {
    label: 'تحویل داده شده',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
  },
  cancelled: {
    label: 'لغو شده',
    dot: 'bg-rose-500',
    text: 'text-rose-700',
    bg: 'bg-rose-50',
  },
};

const PAYMENT_STATUS_MAP = {
  paid: {
    label: 'پرداخت شده',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
  },
  unpaid: {
    label: 'پرداخت نشده',
    dot: 'bg-rose-500',
    text: 'text-rose-700',
    bg: 'bg-rose-50',
  },
  failed: {
    label: 'ناموفق',
    dot: 'bg-rose-500',
    text: 'text-rose-700',
    bg: 'bg-rose-50',
  },
};

const PAYMENT_METHOD_LABEL = {
  online: 'پرداخت آنلاین',
  cash_on_delivery: 'پرداخت در محل',
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const toToman = (value) =>
  `${Number(value || 0).toLocaleString('fa-IR')} تومان`;

const toPersianDate = (iso) =>
  iso
    ? new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date(iso))
    : '—';

/* ------------------------------------------------------------------ */
/*  Small presentational pieces                                        */
/* ------------------------------------------------------------------ */

function StatusChip({ map, value, fallback = 'نامشخص' }) {
  const s = map[value] ?? {
    label: fallback,
    dot: 'bg-slate-400',
    text: 'text-slate-600',
    bg: 'bg-slate-50',
  };
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${s.bg} ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

function SectionCard({ icon: Icon, title, children, className = '' }) {
  return (
    <section
      className={`neu-raised rounded-2xl bg-white p-6 md:p-7 ${className}`}>
      <header className='mb-5 flex items-center gap-2.5'>
        <span className='flex h-8 w-8 items-center justify-center rounded-full bg-[#1E2468]/5 text-[#1E2468]'>
          <Icon size={16} strokeWidth={1.75} />
        </span>
        <h2 className='text-[15px] font-semibold text-[#1E2468]'>{title}</h2>
      </header>
      {children}
    </section>
  );
}

function ConfigChip({ children }) {
  return (
    <span className='rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600'>
      {children}
    </span>
  );
}

function OrderItemRow({ item }) {
  const { snapshot, quantity, total_price } = item;
  const imageUrl = snapshot?.image?.currentImage ?? null;
  const fabrics = snapshot?.fabrics ?? [];
  const attributes = snapshot?.attributes ?? [];

  return (
    <div className='flex gap-4 py-5 first:pt-0 last:pb-0'>
      <div className='relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 md:h-24 md:w-24'>
        {imageUrl ? (
          <ShowImage
            src={imageUrl}
            alt={snapshot?.title ?? 'محصول'}
            fill
            sizes='96px'
            className='object-cover'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center text-slate-300'>
            <Package size={22} strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className='flex min-w-0 flex-1 flex-col justify-between'>
        <div>
          <div className='flex items-start justify-between gap-3'>
            <h3 className='text-sm font-medium leading-snug text-slate-800'>
              {snapshot?.title ?? 'بدون عنوان'}
            </h3>
            <span className='shrink-0 text-sm font-semibold text-[#1E2468]'>
              {toToman(total_price)}
            </span>
          </div>

          <div className='mt-2 flex flex-wrap gap-1.5'>
            {snapshot?.size?.name && (
              <ConfigChip>سایز: {snapshot.size.name}</ConfigChip>
            )}
            {fabrics.map((f, i) => (
              <ConfigChip key={f?.id ?? i}>پارچه: {f?.name ?? f}</ConfigChip>
            ))}
            {attributes.map((a, i) => (
              <ConfigChip key={i}>
                {a?.name ?? a?.key}: {a?.value}
              </ConfigChip>
            ))}
          </div>
        </div>

        <div className='mt-3 flex items-center justify-between text-xs text-slate-500'>
          <span>تعداد: {quantity.toLocaleString('fa-IR')}</span>
          <span>قیمت واحد: {toToman(item.unit_price)}</span>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, muted = false }) {
  return (
    <div className='flex items-center justify-between py-2 text-sm'>
      <span className={muted ? 'text-slate-500' : 'text-slate-600'}>
        {label}
      </span>
      <span className={muted ? 'text-slate-500' : 'font-medium text-slate-800'}>
        {value}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function OrderDetail({ order }) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const {
    id,
    created_at,
    order_status,
    payment_status,
    payment_method,
    payment_ref,
    paid_at,
    tracking_code,
    notes,
    items = [],
    shipping_address_snapshot: addr,
    subtotal,
    discount,
    shipping_price,
    total_price,
  } = order;

  const orderCode = `ORD-${String(id).padStart(6, '0')}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(orderCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      dir='rtl'
      className='min-h-screen bg-[#FAF8F3] px-4 py-8 md:px-8 lg:py-12'>
      <div className='mx-auto max-w-6xl'>
        {/* ---------------- Header ---------------- */}
        <div className='mb-8 flex flex-col gap-5'>
          <a
            href='/dashboard/orders'
            className='inline-flex w-fit items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-[#1E2468]'>
            <ArrowRight size={14} />
            بازگشت به سفارش‌ها
          </a>

          <div className='flex flex-col justify-between gap-4 md:flex-row md:items-end'>
            <div>
              <div className='mb-2 flex items-center gap-2'>
                <span
                  dir='ltr'
                  className='text-xs font-medium tracking-wide text-slate-400'>
                  {orderCode}
                </span>
                <button
                  onClick={handleCopy}
                  className='text-slate-300 transition hover:text-[#1E2468]'
                  aria-label='کپی کد سفارش'>
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                </button>
              </div>
              <h1 className='text-2xl font-semibold text-[#1E2468] md:text-3xl'>
                سفارش شما
              </h1>
              <p className='mt-1.5 text-sm text-slate-500'>
                ثبت‌شده در {toPersianDate(created_at)}
              </p>
            </div>

            <div className='flex flex-wrap gap-2'>
              <StatusChip map={ORDER_STATUS_MAP} value={order_status} />
              <StatusChip map={PAYMENT_STATUS_MAP} value={payment_status} />
            </div>
          </div>
        </div>

        {/* ---------------- Body ---------------- */}
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start lg:gap-8'>
          {/* Main column */}
          <div className='space-y-6 lg:col-span-2'>
            <SectionCard
              icon={Package}
              title={`اقلام سفارش (${items.length.toLocaleString('fa-IR')})`}>
              <div className='divide-y divide-slate-100'>
                {items.map((item) => (
                  <OrderItemRow key={item.id} item={item} />
                ))}
              </div>
            </SectionCard>

            <SectionCard icon={MapPin} title='آدرس ارسال'>
              <div className='space-y-1.5 text-sm leading-relaxed text-slate-600'>
                <p className='font-medium text-slate-800'>{addr?.full_name}</p>
                <p>
                  {addr?.province}، {addr?.city}
                </p>
                <p>{addr?.address_line}</p>
                <div className='mt-3 flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500'>
                  <span dir='ltr'>{addr?.phone}</span>
                  <span>کد پستی: {addr?.postal_code}</span>
                </div>
              </div>
            </SectionCard>

            {notes && (
              <SectionCard icon={StickyNote} title='یادداشت سفارش'>
                <p className='text-sm leading-relaxed text-slate-600'>
                  {notes}
                </p>
              </SectionCard>
            )}
          </div>

          {/* Sidebar */}
          <div className='space-y-6  '>
            <SectionCard icon={CreditCard} title='خلاصه سفارش'>
              <div className='divide-y divide-slate-100'>
                <div className='pb-2'>
                  <SummaryRow label='جمع جزء' value={toToman(subtotal)} muted />
                  <SummaryRow
                    label='هزینه ارسال'
                    value={
                      shipping_price > 0 ? toToman(shipping_price) : 'رایگان'
                    }
                    muted
                  />
                  {discount > 0 && (
                    <SummaryRow
                      label='تخفیف'
                      value={`− ${toToman(discount)}`}
                      muted
                    />
                  )}
                </div>
                <div className='flex items-center justify-between pt-4'>
                  <span className='text-sm font-medium text-slate-700'>
                    مبلغ نهایی
                  </span>
                  <span className='text-xl font-semibold text-[#F5820A]'>
                    {toToman(total_price)}
                  </span>
                </div>
              </div>
            </SectionCard>

            <SectionCard icon={Truck} title='پرداخت و ارسال'>
              <div className='space-y-3 text-sm'>
                <div className='flex items-center justify-between'>
                  <span className='text-slate-500'>روش پرداخت</span>
                  <span className='font-medium text-slate-700'>
                    {PAYMENT_METHOD_LABEL[payment_method] ?? payment_method}
                  </span>
                </div>
                {payment_ref && (
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>کد پیگیری پرداخت</span>
                    <span dir='ltr' className='font-medium text-slate-700'>
                      {payment_ref}
                    </span>
                  </div>
                )}
                {paid_at && (
                  <div className='flex items-center justify-between'>
                    <span className='text-slate-500'>زمان پرداخت</span>
                    <span className='font-medium text-slate-700'>
                      {toPersianDate(paid_at)}
                    </span>
                  </div>
                )}
                <div className='flex items-center justify-between border-t border-slate-100 pt-3'>
                  <span className='text-slate-500'>کد رهگیری مرسوله</span>
                  {tracking_code ? (
                    <span dir='ltr' className='font-medium text-slate-700'>
                      {tracking_code}
                    </span>
                  ) : (
                    <span className='text-xs text-slate-400'>
                      پس از ارسال ثبت می‌شود
                    </span>
                  )}
                </div>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    </div>
  );
}
