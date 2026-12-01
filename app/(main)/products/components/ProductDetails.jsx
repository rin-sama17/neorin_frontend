"use client";

import { useState } from "react";
import GallerySlider from "./GallerySlider";
import Link from "next/link";
import { Form, Formik } from "formik";
import SelectDropdown from "@/common/inputs/Selector";
import AddToCart from "@/components/cart/AddToCart";
import MobileAddToCart from "@/components/cart/MobileAddToCart";

const LOW_STOCK = 5;

const ProductDetails = ({ product }) => {
  const {
    title,
    description,
    material,
    price,
    discount,
    sizes,
    colors,
    city,
    view,
    is_special,
    image,
    gallery,
    slug,
    tags,
    category_attribute_with_values,
    checkout_attributes,
    allCategories,
  } = product;

  // شناسه‌ی انتخاب‌شده = id ردیف product_sizes (نه size_id)
  const [selectedSize, setSelectedSize] = useState(
    () => (sizes?.find((s) => s.stock > 0) ?? sizes?.[0])?.id ?? null,
  );

  const activeSize = sizes?.find((s) => s.id === selectedSize);
  const activeDiscount = activeSize
    ? (activeSize.discount ?? discount)
    : discount;

  const originalPrice = Number(activeSize?.original_price ?? price ?? 0);
  const discountValue = activeDiscount?.value ?? null;

  const displayPrice = activeDiscount
    ? Number(
        activeDiscount.final_price ??
          Math.round(originalPrice * (1 - Number(discountValue || 0) / 100)),
      )
    : originalPrice;

  const outOfStock = activeSize ? activeSize.stock <= 0 : false;

  // ساخت initialValues از checkout_attributes
  const attributeInitialValues = (checkout_attributes ?? []).reduce(
    (acc, attr) => ({ ...acc, [`attr_${attr.id}`]: "" }),
    {},
  );

  // تبدیل formik values به فرمت مورد نیاز AddToCart
  const buildAttributes = (values) =>
    (checkout_attributes ?? [])
      .filter((attr) => values[`attr_${attr.id}`] !== "")
      .map((attr) => ({
        attribute_id: attr.id,
        value_id: values[`attr_${attr.id}`],
      }));

  // ساخت slug برای duplicate check
  const buildSlug = (values) => {
    const attrPart = (checkout_attributes ?? [])
      .filter((attr) => values[`attr_${attr.id}`] !== "")
      .sort((a, b) => a.id - b.id)
      .map((attr) => `${attr.id}:${values[`attr_${attr.id}`]}`)
      .join("|");

    return [
      `p${product.id}`,
      `s${selectedSize ?? 0}`,
      attrPart ? `a${attrPart}` : null,
    ]
      .filter(Boolean)
      .join("_");
  };

  return (
    <div className="w-full px-4 py-6 pb-28 md:p-8 lg:p-10 lg:pb-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 mb-6 text-xs text-slate-400 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-slate-600 transition shrink-0">
          خانه
        </Link>
        {allCategories?.map((cat) => (
          <div key={cat.id} className="flex items-center gap-1 shrink-0">
            <i className="fa-solid fa-chevron-left text-[10px]" />
            <span className="hover:text-slate-600 transition cursor-pointer">
              {cat.name}
            </span>
          </div>
        ))}
        <i className="fa-solid fa-chevron-left text-[10px] shrink-0" />
        <span className="text-slate-600 truncate">{title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 xl:gap-20">
        {/* Gallery */}
        <div className="relative lg:sticky lg:top-6 lg:self-start">
          {colors?.length > 0 && (
            <div className="absolute top-4 right-4 z-20 flex">
              {colors.map((color, index) => (
                <span
                  key={color.id}
                  className={`w-6 h-8 border border-white ring-1 ring-slate-200 ${
                    index === 0
                      ? "rounded-r-lg"
                      : index === colors.length - 1
                        ? "rounded-l-lg"
                        : ""
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          )}
          <GallerySlider
            gallery={gallery}
            image={image}
            slug={slug}
            sizeImages={(sizes ?? [])
              .filter((s) => s.image?.indexArray)
              .map((s) => ({ id: s.id, indexArray: s.image.indexArray }))}
            activeSizeId={selectedSize}
          />
        </div>

        {/* Info + purchase */}
        <div className="flex flex-col gap-8">
          {/* Title block */}
          <div>
            {is_special == 1 && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-secondary/10 text-secondary mb-3">
                کالکشن ویژه
              </span>
            )}
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-xl md:text-2xl font-semibold text-slate-900 leading-snug">
                {title}
              </h1>
              <span className="flex items-center gap-1 text-xs text-slate-400 shrink-0 mt-1.5">
                <i className="fa-regular fa-eye" />
                {Number(view).toLocaleString()}
              </span>
            </div>
            {material && (
              <p className="text-sm text-slate-400 mt-1">{material}</p>
            )}
            {city?.name && (
              <p className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                <i className="fa-solid fa-location-dot text-[10px]" />
                {city.name}
              </p>
            )}
          </div>

          {/* Purchase card — size, price, attributes, add to cart */}
          <div
            id="purchase-panel"
            className="flex flex-col gap-5 bg-white border border-slate-100 rounded-2xl p-5 md:p-6 scroll-mt-6"
          >
            {/* Sizes */}
            {sizes?.length > 0 && (
              <div>
                <p className="text-xs text-slate-400 mb-3 font-medium">سایز</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const selected = selectedSize === size.id;
                    const soldOut = size.stock <= 0;

                    return (
                      <button
                        key={size.id}
                        type="button"
                        disabled={soldOut}
                        onClick={() => setSelectedSize(size.id)}
                        className={`rounded-xl px-3 py-2 text-right transition-all border disabled:cursor-not-allowed disabled:opacity-50 ${
                          selected
                            ? "bg-slate-900 border-slate-900 text-white"
                            : "border-slate-200 hover:border-slate-400 text-slate-700"
                        }`}
                      >
                        <p
                          className={`text-sm font-medium leading-none ${
                            soldOut ? "line-through" : ""
                          }`}
                        >
                          {size.name}
                        </p>
                        {(size.width || size.height) && (
                          <p
                            className={`text-xs mt-1 ${
                              selected ? "text-slate-300" : "text-slate-400"
                            }`}
                          >
                            {size.width ?? "-"} × {size.height ?? "-"}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {activeSize && (
                  <p
                    className={`text-xs mt-3 ${
                      outOfStock
                        ? "text-red-500"
                        : activeSize.stock <= LOW_STOCK
                          ? "text-amber-600"
                          : "text-slate-400"
                    }`}
                  >
                    {outOfStock
                      ? "ناموجود"
                      : activeSize.stock <= LOW_STOCK
                        ? `فقط ${activeSize.stock} عدد باقی مانده`
                        : "موجود در انبار"}
                  </p>
                )}
              </div>
            )}

            {/* Price */}
            <div className="py-4 border-y border-slate-100">
              {activeDiscount ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="line-through text-slate-400 text-sm">
                      {originalPrice.toLocaleString()}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-xs">
                      {discountValue}٪
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-slate-900">
                    {displayPrice.toLocaleString()}
                    <span className="text-sm font-normal text-slate-400 mr-1">
                      تومان
                    </span>
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-semibold text-slate-900">
                  {displayPrice.toLocaleString()}
                  <span className="text-sm font-normal text-slate-400 mr-1">
                    تومان
                  </span>
                </span>
              )}
            </div>

            {/* Attributes + AddToCart */}
            <Formik initialValues={attributeInitialValues} onSubmit={() => {}}>
              {({ values }) => (
                <>
                  <Form className="flex flex-col gap-4">
                    {checkout_attributes?.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {checkout_attributes.map((attribute) =>
                          attribute.values?.length > 0 ? (
                            <SelectDropdown
                              key={attribute.id}
                              label={attribute.name}
                              name={`attr_${attribute.id}`}
                              options={attribute.values}
                              placeholder="انتخاب کنید"
                            />
                          ) : null,
                        )}
                      </div>
                    )}

                    {/* Desktop add-to-cart — hidden on mobile, replaced by the sticky bar below */}
                    <div className="hidden md:block">
                      <AddToCart
                        product={product}
                        selectedSize={selectedSize}
                        selectedAttributes={buildAttributes(values)}
                        slug={buildSlug(values)}
                        disabled={outOfStock}
                      />
                    </div>
                  </Form>

                  <MobileAddToCart
                    activeDiscount={activeDiscount}
                    displayPrice={displayPrice}
                    originalPrice={originalPrice}
                    discountValue={discountValue}
                    product={product}
                    selectedSize={selectedSize}
                    selectedAttributes={buildAttributes(values)}
                    slug={buildSlug(values)}
                    disabled={outOfStock}
                  />
                </>
              )}
            </Formik>
          </div>

          {/* Specs */}
          {(material ||
            category_attribute_with_values?.some((a) => a.value)) && (
            <div>
              <p className="text-xs text-slate-400 mb-3 font-medium">مشخصات</p>
              <div className="rounded-xl border border-slate-100 divide-y divide-slate-100">
                {material && (
                  <div className="flex justify-between px-4 py-2.5 text-sm">
                    <span className="text-slate-400">جنس پارچه</span>
                    <span className="text-slate-800 font-medium">
                      {material}
                    </span>
                  </div>
                )}
                {category_attribute_with_values
                  ?.filter((a) => a.value)
                  .map((attr) => (
                    <div
                      key={attr.id}
                      className="flex justify-between px-4 py-2.5 text-sm"
                    >
                      <span className="text-slate-400">{attr.name}</span>
                      <span className="text-slate-800 font-medium">
                        {attr.value} {attr.unit}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Description */}
          {description && (
            <div>
              <p className="text-xs text-slate-400 mb-3 font-medium">توضیحات</p>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {description}
              </p>
            </div>
          )}

          {/* Tags */}
          {tags && (
            <div className="flex flex-wrap gap-2">
              {tags.split("/").map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full border border-slate-200 text-xs text-slate-400"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
