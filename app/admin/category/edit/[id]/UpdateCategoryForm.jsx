"use client";
import { useState } from "react";
import { Form, Formik } from "formik";
import Label from "@/common/inputs/Label";
import Input from "@/common/inputs/Input";
import Link from "next/link";
import SelectDropdown from "@/common/inputs/Selector";
import { useCategoryRequest } from "@/admin/hooks/useCategoryRequest";
import ImageUploader from "@/common/image/ImageUploader";
import { convertToForm } from "@/utility";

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

const UpdateCategoryForm = ({ category, categories }) => {
  const { updateCategory } = useCategoryRequest();
  // بعد از موفقیت، تا تکمیل ریدایرکت دکمه فعال نشود
  const [done, setDone] = useState(false);
  return (
    <Formik
      initialValues={{
        name: category.name ?? "",
        description: category.description ?? "",
        icon: category.icon ?? "",
        image: category.image,
        status: Number(category.status),
        parent_id: category.parent_id ? category.parent_id : "",
      }}
      onSubmit={async (values, { setErrors }) => {
        const data = convertToForm({
          ...values,
          parent_id: values.parent_id ? Number(values.parent_id) : null,
        });

        try {
          // خطاها (۴۲۲ و غیره) توسط toast.promise در هوک نمایش داده می‌شوند
          await updateCategory({
            data,
            categoryId: category.id,
            setErrors,
          });
          setDone(true);
        } catch (error) {
          // دکمه دوباره فعال می‌شود تا کاربر بتواند اصلاح و دوباره ارسال کند
        }
      }}
    >
      {({ values, setFieldValue, isSubmitting }) => {
        const busy = isSubmitting || done;

        return (
          <Form className="bg-white rounded-xl p-4 sm:p-6" noValidate>
            <div className="mb-4 sm:mb-6">
              <h2 className="text-base sm:text-lg font-semibold">
                ویرایش دسته بندی
              </h2>
            </div>

            <fieldset disabled={busy} className="min-w-0 border-0 p-0 m-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="mb-2 sm:col-span-2 lg:col-span-3">
                  <ImageUploader
                    value={values.image}
                    name="image"
                    setFieldValue={setFieldValue}
                    isLink
                  />
                </div>

                <div className="sm:col-span-1 lg:col-span-2">
                  <Label>نام دسته</Label>
                  <Input name="name" placeholder="مثال: پارچه مبلی" />
                </div>

                <div className="sm:col-span-1">
                  <Label>آیکون</Label>
                  <Input name="icon" placeholder="fa-box" />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <Label>توضیحات</Label>
                  <Input
                    as="textarea"
                    rows={4}
                    name="description"
                    placeholder="توضیحات دسته بندی"
                  />
                </div>

                <SelectDropdown
                  label="دسته والد"
                  name="parent_id"
                  options={[
                    { id: "", name: "دسته اصلی" },
                    ...(categories?.data || []),
                  ]}
                  placeholder="دسته اصلی"
                />

                <SelectDropdown
                  name="status"
                  label="وضعیت"
                  options={[
                    { id: 1, name: "فعال" },
                    { id: 0, name: "غیرفعال" },
                  ]}
                />

                <div className="mt-2 sm:mt-6 border-t pt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:col-span-2 lg:col-span-3">
                  <Link
                    href="/admin/category"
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

export default UpdateCategoryForm;
