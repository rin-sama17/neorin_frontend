"use client";

import { useState } from "react";
import Link from "next/link";
import { Form, Formik } from "formik";
import GallerySlider from "./GallerySlider";
import SelectDropdown from "@/common/inputs/Selector";
import AddToCart from "@/components/cart/AddToCart";
import MobileAddToCart from "@/components/cart/MobileAddToCart";

const LOW_STOCK = 5;
const sectionLabel = "text-xs text-slate-400 mb-3 font-medium";
const fa = (n) => Number(n ?? 0).toLocaleString("fa-IR");

function ColorPicker({ colors, selectedId, onSelect }) {
  const active = colors.find((c) => c.id === selectedId);

  return (
    <div className="mt-4">
      <p className="text-xs text-slate-400 mb-2">
        رنگ: <span className="text-slate-700 font-medium">{active?.name}</span>
      </p>
      <div
        role="radiogroup"
        aria-label="انتخاب رنگ"
        className="flex flex-wrap gap-2 sm:gap-3"
      >
        {colors.map((color) => {
          const selected = color.id === selectedId;

          return (
            <button
              key={color.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={color.name}
              title={color.name}
              onClick={() => onSelect(color.id)}
              className={`grid place-items-center w-10 h-10 sm:w-9 sm:h-9 shrink-0 rounded-full border-2 transition ${
                selected
                  ? "border-slate-900"
                  : "border-transparent hover:border-slate-300"
              }`}
            >
              <span
                className="grid place-items-center w-7 h-7 sm:w-6 sm:h-6 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: color.hex }}
              >
                {selected && (
                  <i className="fa-solid fa-check text-[10px] text-white mix-blend-difference" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Price({ original, final }) {
  const percent =
    original > final ? Math.round((1 - final / original) * 100) : 0;

  return (
    <div className="py-4 border-y border-slate-100">
      {percent > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="line-through text-slate-400 text-sm">
            {fa(original)}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-xs">
            {fa(percent)}٪
          </span>
        </div>
      )}
      <span className="text-xl sm:text-2xl font-semibold text-slate-900">
        {fa(final)}
        <span className="text-sm font-normal text-slate-400 mr-1">تومان</span>
      </span>
    </div>
  );
}

const ProductDetails = ({ product }) => {
  const {
    title,
    description,
    material,
    price,
    discount,
    sizes = [],
    colors = [],
    city,
    view,
    is_special,
    image,
    gallery = [],
    slug,
    tags,
    category_attribute_with_values,
    checkout_attributes = [],
    allCategories,
  } = product;

  // id ردیف product_sizes (نه size_id)
  const [selectedSize, setSelectedSize] = useState(
    () => (sizes.find((s) => s.stock > 0) ?? sizes[0])?.id ?? null,
  );
  const [selectedColor, setSelectedColor] = useState(colors[0]?.id ?? null);

  const activeSize = sizes.find((s) => s.id === selectedSize);
  const activeDiscount = activeSize?.discount ?? discount;
  const discountValue = activeDiscount?.value ?? null;
  const originalPrice = Number(activeSize?.original_price ?? price ?? 0);
  const displayPrice = Number(activeDiscount?.final_price ?? originalPrice);
  const outOfStock = activeSize ? activeSize.stock <= 0 : false;
  const lowStock = !outOfStock && activeSize?.stock <= LOW_STOCK;
  const specs = [
    ...(material
      ? [{ id: "material", name: "جنس پارچه", value: material }]
      : []),
    ...(category_attribute_with_values?.filter((a) => a.value) ?? []),
  ];

  const initialValues = Object.fromEntries(
    checkout_attributes.map((a) => [`attr_${a.id}`, ""]),
  );

  const buildCartProps = (values) => {
    const attributes = checkout_attributes
      .filter((a) => values[`attr_${a.id}`] !== "")
      .map((a) => ({ attribute_id: a.id, value_id: values[`attr_${a.id}`] }));

    const attrPart = [...attributes]
      .sort((a, b) => a.attribute_id - b.attribute_id)
      .map((a) => `${a.attribute_id}:${a.value_id}`)
      .join("|");

    return {
      product,
      selectedSize,
      selectedColor,
      selectedAttributes: attributes,
      slug: [
        `p${product.id}`,
        `s${selectedSize ?? 0}`,
        selectedColor && `c${selectedColor}`,
        attrPart && `a${attrPart}`,
      ]
        .filter(Boolean)
        .join("_"),
      disabled: outOfStock,
    };
  };

  return (
    <div className="mx-auto w-full max-w-7xl md:px-6 lg:px-10 md:py-8 pb-28 md:pb-10">
      <nav className="hidden md:flex items-center gap-1 mb-6 text-xs text-slate-400 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="shrink-0 hover:text-slate-600">
          خانه
        </Link>
        {allCategories?.map((cat) => (
          <span key={cat.id} className="flex items-center gap-1 shrink-0">
            <i className="fa-solid fa-chevron-left text-[10px]" />
            {cat.name}
          </span>
        ))}
        <i className="fa-solid fa-chevron-left text-[10px] shrink-0" />
        <span className="text-slate-600">{title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-8 lg:gap-12 xl:gap-20">
        <div className="min-w-0 w-full md:max-w-2xl md:mx-auto lg:max-w-none lg:sticky lg:top-6 lg:self-start">
          <GallerySlider
            gallery={gallery}
            image={image}
            slug={slug}
            sizeImages={sizes
              .filter((s) => s.image?.indexArray)
              .map((s) => ({ id: s.id, indexArray: s.image.indexArray }))}
            activeSizeId={selectedSize}
            activeColorId={selectedColor}
          />
        </div>

        <div className="relative z-10 -mt-6 md:mt-0 rounded-t-3xl md:rounded-none bg-white md:bg-transparent px-4 pt-6 md:px-0 md:pt-0 min-w-0 flex flex-col gap-6 sm:gap-8">
          <header>
            {is_special == 1 && (
              <span className="inline-block px-3 py-1 mb-3 rounded-full text-xs bg-secondary/10 text-secondary">
                کالکشن ویژه
              </span>
            )}
            <div className="flex items-start justify-between gap-3">
              <h1 className="min-w-0 break-words text-lg sm:text-xl lg:text-2xl font-semibold text-slate-900 leading-relaxed">
                {title}
              </h1>
              <span className="flex items-center gap-1 mt-2 text-xs text-slate-400 shrink-0">
                <i className="fa-regular fa-eye" />
                {fa(view)}
              </span>
            </div>

            {colors.length > 0 && (
              <ColorPicker
                colors={colors}
                selectedId={selectedColor}
                onSelect={setSelectedColor}
              />
            )}

            {(material || city?.name) && (
              <p className="mt-3 text-xs sm:text-sm text-slate-400">
                {[material, city?.name].filter(Boolean).join(" · ")}
              </p>
            )}
          </header>

          <div
            id="purchase-panel"
            className="flex flex-col gap-5 border border-slate-100 rounded-2xl bg-white p-4 sm:p-6 scroll-mt-6"
          >
            {sizes.length > 0 && (
              <div>
                <p className={sectionLabel}>سایز</p>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
                  {sizes.map((size) => {
                    const selected = selectedSize === size.id;

                    return (
                      <button
                        key={size.id}
                        type="button"
                        disabled={size.stock <= 0}
                        aria-pressed={selected}
                        onClick={() => setSelectedSize(size.id)}
                        className={`min-w-0 rounded-xl px-2 py-2.5 border text-center transition disabled:opacity-50 disabled:line-through disabled:cursor-not-allowed ${
                          selected
                            ? "bg-slate-900 border-slate-900 text-white"
                            : "border-slate-200 text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        <span className="block text-sm font-medium">
                          {size.name}
                        </span>
                        {(size.width || size.height) && (
                          <span
                            className={`block text-xs mt-1 ${selected ? "text-slate-300" : "text-slate-400"}`}
                          >
                            {size.width ?? "-"} × {size.height ?? "-"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {activeSize && (
                  <p
                    className={`text-xs mt-3 ${outOfStock ? "text-red-500" : lowStock ? "text-amber-600" : "text-slate-400"}`}
                  >
                    {outOfStock
                      ? "ناموجود"
                      : lowStock
                        ? `فقط ${fa(activeSize.stock)} عدد باقی مانده`
                        : "موجود در انبار"}
                  </p>
                )}
              </div>
            )}

            <Price original={originalPrice} final={displayPrice} />

            <Formik initialValues={initialValues} onSubmit={() => {}}>
              {({ values }) => {
                const cartProps = buildCartProps(values);

                return (
                  <>
                    <Form className="flex flex-col gap-4">
                      {checkout_attributes.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 [&>*]:min-w-0">
                          {checkout_attributes.map((attr) =>
                            attr.values?.length > 0 ? (
                              <SelectDropdown
                                key={attr.id}
                                label={attr.name}
                                name={`attr_${attr.id}`}
                                options={attr.values}
                                placeholder="انتخاب کنید"
                              />
                            ) : null,
                          )}
                        </div>
                      )}
                      <div className="hidden md:block">
                        <AddToCart {...cartProps} />
                      </div>
                    </Form>

                    <MobileAddToCart
                      {...cartProps}
                      activeDiscount={activeDiscount}
                      displayPrice={displayPrice}
                      originalPrice={originalPrice}
                      discountValue={discountValue}
                    />
                  </>
                );
              }}
            </Formik>
          </div>

          {specs.length > 0 && (
            <div>
              <p className={sectionLabel}>مشخصات</p>
              <dl className="rounded-xl border border-slate-100 divide-y divide-slate-100">
                {specs.map((s) => (
                  <div
                    key={s.id}
                    className="flex justify-between gap-4 px-4 py-2.5 text-sm"
                  >
                    <dt className="text-slate-400">{s.name}</dt>
                    <dd className="min-w-0 break-words text-left text-slate-800 font-medium">
                      {s.value} {s.unit}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {description && (
            <div>
              <p className={sectionLabel}>توضیحات</p>
              <p className="text-sm text-slate-600 leading-7 whitespace-pre-wrap break-words">
                {description}
              </p>
            </div>
          )}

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
