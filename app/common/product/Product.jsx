import Link from "next/link";
import ShowImage from "@/common/image/ShowImage";
import { formatToman } from "@/lib/utils";

const IMAGE_SIZES = "(max-width: 640px) 144px, (max-width: 1024px) 33vw, 25vw";

const Product = ({ product }) => {
  const imageUrl = product.image?.currentImage;
  const galleryUrl =
    product.gallery?.[0]?.url?.currentImage ||
    product.gallery?.[0]?.currentImage;

  return (
    <Link
      href={`/products/${product.slug}/${product.id}`}
      className="
        group flex h-full w-36 min-w-0 flex-col overflow-hidden
        rounded-xl bg-white shadow-card
        transition-all duration-300
        active:scale-[0.98]
        sm:w-auto
        [@media(hover:hover)]:hover:-translate-y-1
        [@media(hover:hover)]:hover:shadow-hover
      "
    >
      <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-100">
        {imageUrl && (
          <ShowImage
            src={imageUrl}
            fill
            sizes={IMAGE_SIZES}
            alt={product.title}
            className="
              object-cover transition-transform duration-500              [@media(hover:hover)]:group-hover:scale-105
            "
          />
        )}

        {galleryUrl && (
          <ShowImage
            src={galleryUrl}
            fill
            sizes={IMAGE_SIZES}
            alt={product.title}
            className="
              hidden object-cover opacity-0
              transition-opacity duration-500
              md:block [@media(hover:hover)]:group-hover:opacity-100
            "
          />
        )}

        {product.is_special == 1 && (
          <span className="absolute right-2 top-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-white sm:text-[11px] lg:right-3 lg:top-3 lg:px-3 lg:py-1 lg:text-xs">
            ویژه
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-2.5 sm:p-3 lg:p-4">
        <h3 className="min-h-10 text-[13px] font-semibold leading-5 text-text-primary line-clamp-2 lg:text-sm">
          {product.title}
        </h3>

        {product.product_status && (
          <p className="text-[11px] text-text-secondary line-clamp-1 lg:text-xs">
            {product.product_status}
          </p>
        )}

        {product.price && (
          <div className="mt-auto pt-1">
            <span className="whitespace-nowrap text-[13px] font-bold text-primary lg:text-sm">
              {formatToman(product.price)}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default Product;
