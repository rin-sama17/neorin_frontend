"use client";

import { Formik, Form } from "formik";
import { useSizeMutations } from "@/hooks/admin";
import FormContainer from "@/components/forms/FormContainer";
import FormSection from "@/components/forms/FormSection";
import FormGrid from "@/components/forms/FormGrid";
import FormActions from "@/components/forms/FormActions";
import TextField from "@/components/forms/TextField";
import StatusField from "@/components/forms/StatusField";
import SortField from "@/components/forms/SortField";
import Link from "next/link";

export default function CreateSizeForm() {
  const { createSize, isCreating } = useSizeMutations();

  return (
    <Formik
      initialValues={{
        name: "",
        width: "",
        height: "",
        is_active: 1,
        sort: "",
      }}
      onSubmit={(values, { setErrors }) => {
        createSize({ data: values, setErrors });
      }}
    >
      <Form>
        <FormContainer title="ساخت سایز جدید">
          <FormSection title="مشخصات سایز">
            <FormGrid cols={2}>
              <TextField
                name="name"
                label="نام سایز"
                placeholder="مثال: دونفره"
                required
              />
              <TextField
                name="width"
                label="عرض (سانتی‌متر)"
                placeholder="اختیاری"
                type="number"
              />
              <TextField
                name="height"
                label="طول (سانتی‌متر)"
                placeholder="اختیاری"
                type="number"
              />
            </FormGrid>
          </FormSection>

          <FormSection title="تنظیمات">
            <FormGrid cols={2}>
              <StatusField name="is_active" label="وضعیت" />
              <SortField name="sort" label="ترتیب نمایش" />
            </FormGrid>
          </FormSection>

          <FormActions align="left">
            <Link
              href="/admin/size"
              aria-disabled={isCreating}
              tabIndex={isCreating ? -1 : undefined}
              onClick={(e) => isCreating && e.preventDefault()}
              className={`btn btn-outline ${
                isCreating ? "pointer-events-none opacity-60" : ""
              }`}
            >
              انصراف
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isCreating}
              aria-busy={isCreating}
            >
              {isCreating ? "در حال ذخیره..." : "ذخیره"}
            </button>
          </FormActions>
        </FormContainer>
      </Form>
    </Formik>
  );
}
