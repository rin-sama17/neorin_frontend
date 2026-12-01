// UpdateColorForm.jsx
"use client";
import { Form, Formik } from "formik";
import Label from "@/common/inputs/Label";
import Input from "@/common/inputs/Input";
import Link from "next/link";
import { useColorRequest } from "@/admin/hooks/useColorRequest";

const UpdateColorForm = ({ color }) => {
  const { updateColor } = useColorRequest();

  return (
    <Formik
      initialValues={{
        name: color.name,
        hex: color.hex,
      }}
      onSubmit={(data, { setErrors }) => {
        updateColor({ ...data, colorId: color.id, setErrors });
      }}
    >
      {({ values, setFieldValue }) => (
        <Form className="bg-white rounded-xl p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">ویرایش رنگ</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <div className="col-span-2">
              <Label>نام رنگ</Label>
              <Input name="name" placeholder="مثال: آبی نفتی" />
            </div>

            <div>
              <Label>کد رنگ</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={values.hex}
                  onChange={(e) => setFieldValue("hex", e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer border border-slate-200"
                />
                <div>
                  <Input name="hex" placeholder="#FF0000" />
                </div>
              </div>
            </div>

            <div className="mt-6 border-t pt-4 flex justify-end gap-2 col-span-3">
              <Link
                href="/admin/color"
                className="px-4 h-9 border rounded-md flex items-center"
              >
                انصراف
              </Link>
              <button
                type="submit"
                className="px-4 h-9 rounded-md bg-primary text-white"
              >
                ذخیره
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateColorForm;
