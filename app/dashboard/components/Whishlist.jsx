"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, X } from "lucide-react";

import WishlistButton from "@/components/WishlistButton";
import ShowImage from "@/common/image/ShowImage";

/* ------------------------------------------------------------------ */
/*  Helpers                                                             */
/* ------------------------------------------------------------------ */

const toToman = (value) =>
  `${Number(value || 0).toLocaleString("fa-IR")} تومان`;

/**
 * Resolves a display price for a product card.
 * Falls back to the cheapest size price when sizes exist, otherwise the
 * product's own price — mirrors PriceCalculatorService's base resolution.
 */
function getBasePrice(product) {
  if (product.sizes?.length) {
    return Math.min(...product.sizes.map((s) => Number(s.original_price)));
  }
  return Number(product.price);
}

/* ------------------------------------------------------------------ */
/*  Card                                                                */
/* ------------------------------------------------------------------ */

function WishlistCard({ product }) {
  const imageUrl = product.image?.currentImage;

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white transition-opacity duration-300 `}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
        <Link href={`/products/${product.slug}/${product.id}`}>
          {imageUrl ? (
            <ShowImage
              src={imageUrl}
              alt={product.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-300">
              <ShoppingBag size={28} strokeWidth={1.2} />
            </div>
          )}
        </Link>

        {product.discount && (
          <span className="absolute right-3 top-3 rounded-full bg-[#F5820A] px-2.5 py-1 text-[11px] font-medium text-white">
            {product.discount.value.toLocaleString("fa-IR")}٪ تخفیف
          </span>
        )}

        <WishlistButton
          productId={product.id}
          initialLiked={true}
          className="bg-white/90 backdrop-blur rounded-full p-1.5"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[1px]">
            <span className="rounded-full bg-slate-800/90 px-3 py-1 text-xs font-medium text-white">
              ناموجود
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.category?.name && (
          <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            {product.category.name}
          </span>
        )}

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-1 text-sm font-medium text-slate-800 transition group-hover:text-[#1E2468]"
        >
          {product.title}
        </Link>

        {product.colors?.length > 0 && (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.id}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/10"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[11px] text-slate-400">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-1">
          {product.discount ? (
            <>
              <span className="text-xs text-slate-400 line-through">
                {product.price}
              </span>

              <span className="text-sm font-semibold text-[#1E2468]">
                {toToman(product.discount.final_price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-[#1E2468]">
              {toToman(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Empty state                                                        */
/* ------------------------------------------------------------------ */

function EmptyWishlist() {
  return (
    <div className="neu-raised flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-20 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5820A]/10 text-[#F5820A]">
        <Heart size={22} strokeWidth={1.5} />
      </span>
      <h3 className="text-base font-semibold text-slate-800">
        لیست علاقه‌مندی‌های شما خالی است
      </h3>
      <p className="mt-1.5 max-w-xs text-sm text-slate-500">
        محصولات مورد علاقه‌تان را نشان کنید تا بعداً راحت‌تر پیدایشان کنید.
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

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function WishlistGrid({ products = [] }) {
  return (
    <div
      dir="rtl"
      className="min-h-dvh bg-[#FAF8F3] px-4 py-8 md:px-8 lg:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#1E2468] md:text-3xl">
              علاقه‌مندی‌ها
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {products.length > 0
                ? `${products.length.toLocaleString("fa-IR")} محصول ذخیره شده`
                : "لیست علاقه‌مندی‌های شما"}
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <WishlistCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
