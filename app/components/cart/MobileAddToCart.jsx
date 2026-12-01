"use client";

import Link from "next/link";
import { useCartContext } from "@/context/CartContext";

const MobileAddToCart = ({
  product,
  selectedSize,
  selectedAttributes,
  slug,
  displayPrice,
  activeDiscount,
  originalPrice,
  discountValue,
}) => {
  const { cart, loading, addToCart, updateQty, removeItem } = useCartContext();

  const cartItem = cart?.items?.find((i) => i.slug === slug);
  const inCart = Boolean(cartItem);
  const quantity = cartItem?.quantity ?? 0;

  const stock = product.stock ?? 0;
  const canIncrease = quantity < stock;

  const add = () => {
    if (!canIncrease || loading) return;

    if (!inCart) {
      addToCart({
        item_type: "product",
        product_id: product.id,
        size_id: selectedSize ?? null,
        quantity: 1,
        fabric_ids: [],
        attributes: selectedAttributes ?? [],
      });
      return;
    }

    updateQty(cartItem.id, quantity + 1);
  };

  const decrease = () => {
    if (!cartItem) return;

    if (quantity === 1) {
      removeItem(cartItem.id);
      return;
    }

    updateQty(cartItem.id, quantity - 1);
  };

  const remove = () => {
    if (!cartItem) return;
    removeItem(cartItem.id);
  };

  return (
    <div
      className="md:hidden fixed bottom-14 inset-x-0 z-30 border-t border-slate-100 bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {inCart && !canIncrease && (
        <p className="pt-2 text-center text-[11px] font-medium text-amber-600">
          حداکثر موجودی قابل سفارش
        </p>
      )}

      <div className="flex items-center gap-3 px-4 py-3">
        {/* Price */}
        <div className="flex shrink-0 flex-col leading-tight">
          {activeDiscount && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-400 line-through">
                {Number(originalPrice).toLocaleString()}
              </span>
              <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[10px] font-medium text-red-500">
                {discountValue}٪
              </span>
            </div>
          )}
          <span className="text-lg font-semibold text-slate-900">
            {Number(displayPrice).toLocaleString()}
            <span className="mr-1 text-[11px] font-normal text-slate-400">
              تومان
            </span>
          </span>
        </div>

        {/* Action */}
        {!inCart ? (
          <button
            onClick={add}
            disabled={loading || stock === 0}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-medium text-white transition active:scale-[0.98] disabled:bg-slate-300"
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner animate-spin text-xs" />
                <span>در حال افزودن...</span>
              </>
            ) : stock === 0 ? (
              "ناموجود"
            ) : (
              <>
                <i className="fa-solid fa-cart-plus text-xs" />
                <span>افزودن به سبد خرید</span>
              </>
            )}
          </button>
        ) : (
          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="flex items-center rounded-full border border-slate-200">
              <button
                onClick={decrease}
                disabled={loading}
                className="flex h-11 w-11 items-center justify-center text-slate-600 transition hover:bg-slate-50 active:scale-95 disabled:opacity-40"
              >
                {loading ? (
                  <i className="fa-solid fa-spinner animate-spin text-xs" />
                ) : quantity === 1 ? (
                  <i className="fa-solid fa-trash text-xs text-red-500" />
                ) : (
                  <i className="fa-solid fa-minus text-xs" />
                )}
              </button>

              <span className="flex h-11 w-8 items-center justify-center text-sm font-semibold text-slate-900">
                {quantity}
              </span>

              <button
                onClick={add}
                disabled={!canIncrease || loading}
                className="flex h-11 w-11 items-center justify-center text-slate-700 transition hover:bg-slate-50 active:scale-95 disabled:opacity-40"
              >
                {loading ? (
                  <i className="fa-solid fa-spinner animate-spin text-xs" />
                ) : (
                  <i className="fa-solid fa-plus text-xs" />
                )}
              </button>
            </div>

            <button
              onClick={remove}
              disabled={loading}
              title="حذف از سبد"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full     transitio  hover:bg-red-50  text-red-500 disabled:opacity-40"
            >
              <i className="fa-regular fa-trash-can text-sm" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileAddToCart;
