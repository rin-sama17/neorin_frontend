"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import WishlistButton from "@/components/WishlistButton";
import ShowImage from "@/common/image/ShowImage";

export default function ProductCard({ product, liked }) {
  const { id, slug, title, image, price, discount, stock } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative rounded bg-gray-100 shadow-sm transition-shadow group-hover:shadow-lg border-2 border-gray-300 active:border-secondary/50"
    >
      <div className="relative mb-2 overflow-hidden ">
        <ShowImage
          src={image.currentImage}
          alt={title}
          width={300}
          height={400}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className=" absolute right-3 top-3 z-10 flex flex-col gap-1.5">
          {discount && (
            <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-white">
              ٪{discount.value}-
            </span>
          )}
          {Number(product.is_special) === 1 && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-white">
              ویژه
            </span>
          )}
        </div>

        {stock === 0 && (
          <div className=" absolute inset-0 flex items-center justify-center bg-white/60">
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-primary">
              ناموجود
            </span>
          </div>
        )}
      </div>
      <div className="p-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 flex-1 text-sm font-medium text-primary line-clamp-1">
            <Link
              href={`/products/${slug}/${id}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {title}
            </Link>
          </h3>

          <WishlistButton
            className="relative z-10 shrink-0"
            productId={id}
            initialLiked={liked}
          />
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          {discount ? (
            <>
              <span className="text-xs text-gray-400 line-through">
                {price.toLocaleString()}
              </span>
              <span className="text-sm font-semibold text-primary">
                {discount.final_price.toLocaleString()} تومان
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-primary">
              {price.toLocaleString()} تومان
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
