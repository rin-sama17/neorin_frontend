"use client";

import ShowImage from "@/common/image/ShowImage";

const formatNumber = (value) => Number(value || 0).toLocaleString("fa-IR");
const formatPrice = (value) => `${formatNumber(value)} تومان`;

// نام فیلدهای آیتم را فقط همین‌جا با خروجی API خودتان تطبیق دهید
const normalizeItem = (item) => {
  const quantity = Number(item.quantity ?? item.qty ?? 1);
  const unitPrice = Number(item.unit_price ?? item.price ?? 0);

  return {
    id: item.id,
    name: item.product?.name ?? item.name ?? "محصول",
    image: item.product?.image ?? item.image,
    details: [item.size?.name, ...(item.fabrics?.map((f) => f.name) ?? [])]
      .filter(Boolean)
      .join("، "),
    quantity,
    total: Number(item.total_price ?? item.total ?? unitPrice * quantity),
  };
};

const OrderSummary = ({ cart }) => {
  const items = (cart?.items ?? []).map(normalizeItem);
  const totals = cart?.totals ?? {};

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    totals.subtotal ?? items.reduce((sum, item) => sum + item.total, 0),
  );
  const discount = Number(totals.discount ?? 0);
  const payable = Number(
    totals.payable ?? totals.total ?? Math.max(subtotal - discount, 0),
  );

  return (
    <section aria-labelledby="order-summary-title">
      <h3 id="order-summary-title" className="mb-3 font-bold text-slate-800">
        اقلام سفارش ({formatNumber(count)} عدد)
      </h3>

      <div className="rounded-2xl border border-slate-200">
        <ul className="divide-y divide-slate-100 px-4">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-4">
              {item.image && (
                <ShowImage
                  src={item.image.currentImage}
                  height={64}
                  width={64}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                  {item.name}
                </p>
                {item.details && (
                  <p className="mt-1 text-xs text-slate-500">{item.details}</p>
                )}
                <p className="mt-1 text-xs text-slate-500">
                  تعداد: {formatNumber(item.quantity)}
                </p>
              </div>

              <span className="shrink-0 text-sm font-semibold text-slate-700">
                {formatPrice(item.total)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="space-y-3 rounded-b-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <div className="flex justify-between">
            <dt>جمع اقلام</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>
                تخفیف
                {cart?.coupon?.code ? ` (${cart.coupon.code})` : ""}
              </dt>
              <dd>{formatPrice(discount)}</dd>
            </div>
          )}

          <div className="flex justify-between">
            <dt>هزینه ارسال</dt>
            <dd>پسکرایه</dd>
          </div>

          <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
            <dt>مبلغ قابل پرداخت</dt>
            <dd className="text-primary">{formatPrice(payable)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default OrderSummary;
