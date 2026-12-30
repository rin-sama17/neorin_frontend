"use client";
import { useState } from "react";
import { FieldArray, Form, Formik, setIn } from "formik";
import Label from "@/common/inputs/Label";
import Input from "@/common/inputs/Input";
import Link from "next/link";
import SelectDropdown from "@/common/inputs/Selector";
import { useProductRequest } from "@/admin/hooks/useProductRequest";
import { convertToForm } from "@/utility";
import ImageUploader from "@/common/image/ImageUploader";
import ProductColorImages from "../../create/ProductColorImages";

const PUBLIC_URL = "https://khabine.ir";

const emptySize = () => ({
  key: Math.random().toString(36).slice(2),
  size_id: "",
  price: "",
  stock: "",
  image: "",
  had_image: false,
});

const toSizeRow = (s) => ({
  key: String(s.id),
  size_id: s.size_id ?? "",
  price: s.original_price ?? "",
  stock: s.stock ?? 0,
  image: s.image ?? "",
  had_image: !!s.image,
});

const getInitialValues = (product) => {
  const sizes = (product.sizes ?? []).map(toSizeRow);

  return {
    title: product.title ?? "",
    description: product.description ?? "",
    material: product.material ?? "",
    category_id: product.category?.id ?? "",
    color_ids: product.colors?.map((c) => c.id) ?? [],
    fabric_ids: product.fabrics?.map((f) => f.id) ?? [],
    is_special: Number(product.is_special ?? 0),
    status: Number(product.status ?? 1),
    meta_title: product.seo?.meta_title ?? "",
    meta_description: product.seo?.meta_description ?? "",
    city_id: product.city?.id ?? "",
    image: product.image?.currentImage ?? null,
    gallery: (product.gallery ?? []).map((g) => ({
      key: `old-${g.id}`,
      id: g.id,
      path: g.image?.currentImage,
      color_id: g.color_id ?? 0,
    })),
    tags: product.tags ?? "",
    sizes: sizes.length ? sizes : [emptySize()],
  };
};

const buildFormData = (values, rows, product) => {
  const { sizes: _sizes, gallery, image, ...rest } = values;
  const data = convertToForm(rest);

  if (image instanceof File) {
    data.append("image", image);
  } else if (product.image && !image) {
    data.append("delete_main_image", 1);
  }

  // رنگِ حذف‌شده یا «عمومی» به صورت خالی ارسال می‌شود
  const colorOf = (item) =>
    values.color_ids.some((id) => String(id) === String(item.color_id))
      ? item.color_id
      : "";

  // عکس‌های حذف‌شده
  (product.gallery ?? [])
    .filter((g) => !gallery.some((item) => item.id === g.id))
    .forEach((g) => data.append("deleted_gallery_ids[]", g.id));

  // تغییر رنگ عکس‌های قبلی
  gallery
    .filter((item) => item.id)
    .forEach((item) =>
      data.append(`gallery_colors[${item.id}]`, colorOf(item)),
    );

  // عکس‌های جدید
  gallery
    .filter((item) => item.file)
    .forEach((item, i) => {
      data.append(`images[${i}]`, item.file);
      data.append(`image_colors[${i}]`, colorOf(item));
    });
  // تا بتوان همه‌ی رنگ‌ها یا پارچه‌ها را پاک کرد
  if (!values.color_ids.length) data.append("color_ids[]", "");
  if (!values.fabric_ids.length) data.append("fabric_ids[]", "");

  // قیمت و موجودی محصول از روی سایزها محاسبه می‌شود
  data.append("price", Math.min(...rows.map((r) => Number(r.price) || 0)));
  data.append(
    "stock",
    rows.reduce((sum, r) => sum + (Number(r.stock) || 0), 0),
  );

  // سایزی که ارسال نشود soft delete می‌شود
  rows.forEach((row, i) => {
    data.append(`sizes[${i}][size_id]`, row.size_id);
    data.append(`sizes[${i}][price]`, row.price);
    data.append(`sizes[${i}][stock]`, row.stock === "" ? 0 : row.stock);

    if (row.image instanceof File) {
      data.append(`sizes[${i}][image]`, row.image);
    } else if (row.had_image && !row.image) {
      data.append(`sizes[${i}][delete_image]`, 1);
    }
  });

  return data;
};

// کلیدهای تخت لاراول (sizes.0.price) را به ساختار تو در تو تبدیل می‌کند
const toNestedErrors = (errs) =>
  Object.entries(errs ?? {}).reduce(
    (nested, [key, msg]) => setIn(nested, key, msg),
    {},
  );

const Spinner = () => (
  <svg
    className="animate-spin h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
  </svg>
);

const UpdateProductForm = ({
  categories,
  cities,
  colors,
  fabrics,
  sizes,
  product,
}) => {
  const { updateProduct } = useProductRequest();
  // بعد از موفقیت، تا تکمیل ریدایرکت دکمه فعال نشود
  const [done, setDone] = useState(false);

  const handleSubmit = async (values, { setErrors }) => {
    const rows = values.sizes.filter((s) => s.size_id !== "");

    if (rows.length === 0) {
      setErrors({ sizes: "حداقل یک سایز برای محصول انتخاب کنید" });
      return;
    }

    try {
      // خطاها توسط toast.promise در هوک نمایش داده می‌شوند
      await updateProduct({
        productId: product.id,
        data: buildFormData(values, rows, product),
        setErrors: (errs) => setErrors(toNestedErrors(errs)),
      });
      setDone(true);
    } catch {
      // دکمه دوباره فعال می‌شود تا کاربر اصلاح و دوباره ارسال کند
    }
  };

  return (
    <Formik initialValues={getInitialValues(product)} onSubmit={handleSubmit}>
      {({ setFieldValue, values, errors, isSubmitting }) => {
        const busy = isSubmitting || done;
        const selectedSizeIds = values.sizes.map((s) => String(s.size_id));

        return (
          <Form className="bg-white rounded-xl p-4 sm:p-6" noValidate>
            <div className="mb-4 sm:mb-6">
              <h2 className="text-base sm:text-lg font-semibold">
                ویرایش محصول
              </h2>
            </div>

            <fieldset disabled={busy} className="min-w-0 border-0 p-0 m-0">
              <div className="mb-4 sm:mb-6">
                <ImageUploader
                  value={values.image}
                  isLink
                  name="image"
                  setFieldValue={setFieldValue}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 [&>*]:min-w-0">
                <div>
                  <Label>نام محصول</Label>
                  <Input name="title" placeholder="ست روتختی آرام" />
                </div>

                <SelectDropdown
                  label="دسته بندی"
                  name="category_id"
                  options={categories?.data || []}
                  placeholder="انتخاب دسته"
                />

                <div>
                  <Label>جنس پارچه</Label>
                  <Input name="material" placeholder="پنبه" />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <Label>توضیحات</Label>
                  <Input
                    as="textarea"
                    rows={5}
                    name="description"
                    placeholder="توضیحات محصول"
                  />
                </div>

                {/* سایزها */}
                <div className="sm:col-span-2 lg:col-span-3">
                  <FieldArray name="sizes">
                    {({ push, remove }) => (
                      <div className="rounded-lg border p-3 sm:p-4 bg-slate-50">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm sm:text-base font-semibold">
                            سایزها، قیمت و موجودی
                          </h3>
                          <button
                            type="button"
                            onClick={() => push(emptySize())}
                            disabled={
                              values.sizes.length >= (sizes?.data?.length || 1)
                            }
                            className="px-3 h-8 rounded-md border bg-white text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            + افزودن سایز
                          </button>
                        </div>

                        {typeof errors.sizes === "string" && (
                          <p className="text-xs text-red-600 mb-3">
                            {errors.sizes}
                          </p>
                        )}

                        <div className="space-y-3">
                          {values.sizes.map((row, i) => (
                            <div
                              key={row.key}
                              className="bg-white rounded-lg border p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 [&>*]:min-w-0"
                            >
                              <SelectDropdown
                                label="سایز"
                                name={`sizes.${i}.size_id`}
                                options={(sizes?.data || []).filter(
                                  (s) =>
                                    String(s.id) === String(row.size_id) ||
                                    !selectedSizeIds.includes(String(s.id)),
                                )}
                                placeholder="انتخاب سایز"
                              />

                              <div>
                                <Label>قیمت (تومان)</Label>
                                <Input
                                  name={`sizes.${i}.price`}
                                  type="number"
                                  placeholder="مثال: 1500000"
                                />
                              </div>

                              <div>
                                <Label>موجودی</Label>
                                <Input
                                  name={`sizes.${i}.stock`}
                                  type="number"
                                  placeholder="۱۰ عدد"
                                />
                              </div>

                              <div className="flex flex-col gap-2">
                                <div className="max-w-[160px]">
                                  <ImageUploader
                                    heightClass="h-32"
                                    isLink
                                    value={
                                      row.image instanceof File
                                        ? row.image
                                        : (row.image?.currentImage ?? null)
                                    }
                                    name={`sizes.${i}.image`}
                                    setFieldValue={setFieldValue}
                                  />
                                </div>
                                {values.sizes.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(i)}
                                    className="h-8 px-3 rounded-md border border-red-300 text-red-600 text-sm w-full sm:w-auto"
                                  >
                                    حذف سایز
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </FieldArray>
                </div>

                <div className="lg:col-span-2">
                  <Label>تگ ها</Label>
                  <Input name="tags" placeholder="با / جدا کنید" />
                </div>

                <SelectDropdown
                  name="status"
                  label="وضعیت"
                  options={[
                    { id: 1, name: "فعال" },
                    { id: 0, name: "غیرفعال" },
                  ]}
                />

                <SelectDropdown
                  name="is_special"
                  label="محصول ویژه"
                  options={[
                    { id: 1, name: "بله" },
                    { id: 0, name: "خیر" },
                  ]}
                />

                <div className="sm:col-span-2 lg:col-span-3">
                  <ProductColorImages colors={colors?.data || []} />
                </div>
                <SelectDropdown
                  label="پارچه ها"
                  name="fabric_ids"
                  options={fabrics?.data || []}
                  placeholder="انتخاب پارچه"
                  multiple
                  max={2}
                />

                <SelectDropdown
                  label="کشور سازنده"
                  name="city_id"
                  options={cities?.data || []}
                  placeholder="انتخاب کشور"
                />

                {/* سئو */}
                <div className="sm:col-span-2 lg:col-span-3">
                  <Label>عنوان سئو</Label>
                  <Input
                    name="meta_title"
                    placeholder="مثال: خرید ست روتختی هتلی دونفره"
                  />
                  <div className="mt-1 flex justify-between text-xs text-slate-500">
                    <span>پیشنهاد: 50 تا 60 کاراکتر</span>
                    <span>{values.meta_title?.length || 0}/60</span>
                  </div>

                  <div className="mt-3">
                    <Label>توضیحات سئو</Label>
                    <Input
                      as="textarea"
                      rows={4}
                      name="meta_description"
                      placeholder="توضیح کوتاهی برای نمایش در نتایج گوگل بنویسید."
                    />
                    <div className="mt-1 flex justify-between text-xs text-slate-500">
                      <span>پیشنهاد: 120 تا 160 کاراکتر</span>
                      <span>{values.meta_description?.length || 0}/160</span>
                    </div>
                  </div>
                </div>

                <div
                  dir="ltr"
                  className="sm:col-span-2 lg:col-span-3 rounded-lg ring-2 ring-gray-300 p-4 bg-slate-50 min-w-0"
                >
                  <p className="text-blue-600 text-base sm:text-lg line-clamp-1 break-words">
                    {values.meta_title || "عنوان صفحه"}
                  </p>
                  <p className="text-green-700 text-xs mt-1 truncate">
                    {PUBLIC_URL}/product
                  </p>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 break-words">
                    {values.meta_description ||
                      "توضیحات صفحه در نتایج گوگل نمایش داده می‌شود."}
                  </p>
                </div>

                <div className="mt-2 sm:mt-6 border-t pt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:col-span-2 lg:col-span-3">
                  <Link
                    href="/admin/product"
                    aria-disabled={busy}
                    tabIndex={busy ? -1 : undefined}
                    onClick={(e) => busy && e.preventDefault()}
                    className={`px-4 h-10 sm:h-9 w-full sm:w-auto border rounded-md flex items-center justify-center transition ${
                      busy ? "pointer-events-none opacity-60" : ""
                    }`}
                  >
                    انصراف
                  </Link>

                  <button
                    type="submit"
                    disabled={busy}
                    aria-busy={busy}
                    className="px-4 h-10 sm:h-9 w-full sm:w-auto rounded-md bg-primary text-white flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {busy && <Spinner />}
                    {busy ? "در حال ذخیره..." : "ذخیره"}
                  </button>
                </div>
              </div>
            </fieldset>
          </Form>
        );
      }}
    </Formik>
  );
};

export default UpdateProductForm;
