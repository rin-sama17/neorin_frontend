"use client";
import { useEffect, useState } from "react";
import { FieldArray, useFormikContext } from "formik";
import Label from "@/common/inputs/Label";
import SelectDropdown from "@/common/inputs/Selector";
import ShowImage from "@/common/image/ShowImage";
// آدرس فایل‌های public لاراول؛ با تنظیم پروژه‌ی خودت هماهنگ کن
const STORAGE_URL = process.env.NEXT_PUBLIC_STORAGE_URL ?? "";
const toSrc = (path = "") => `${STORAGE_URL}/${path.replace(/\\/g, "/")}`;

const imgClass = "w-full aspect-square object-cover rounded-md";

function Preview({ file }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return url ? <img src={url} alt="" className={imgClass} /> : null;
}

export default function ProductColorImages({ colors = [] }) {
  const { values } = useFormikContext();

  const selected = colors.filter((c) =>
    values.color_ids.some((id) => String(id) === String(c.id)),
  );
  const options = [{ id: 0, name: "عکس عمومی" }, ...selected];

  return (
    <div className="rounded-lg border p-3 sm:p-4 bg-slate-50 space-y-3">
      <h3 className="text-sm sm:text-base font-semibold">رنگ‌ها و گالری</h3>

      <SelectDropdown
        label="رنگ ها"
        name="color_ids"
        options={colors}
        placeholder="انتخاب رنگ"
        multiple
        showColor
      />

      <FieldArray name="gallery">
        {({ push, remove }) => (
          <>
            <div>
              <Label>تصاویر گالری</Label>
              <input
                type="file"
                accept="image/*"
                multiple
                className="block w-full text-sm"
                onChange={(e) => {
                  Array.from(e.target.files || []).forEach((file) =>
                    push({
                      key: `${Date.now()}-${Math.random()}`,
                      file,
                      color_id: 0,
                    }),
                  );
                  e.target.value = "";
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {values.gallery.map((item, i) => (
                <div
                  key={item.key}
                  className="bg-white rounded-lg border p-2 space-y-2 min-w-0"
                >
                  {item.file ? (
                    <Preview file={item.file} />
                  ) : (
                    <ShowImage
                      height={400}
                      width={300}
                      src={toSrc(item.path)}
                      alt=""
                      className={imgClass}
                    />
                  )}
                  <SelectDropdown
                    label="رنگ عکس"
                    name={`gallery.${i}.color_id`}
                    options={options}
                  />
                  <button
                    type="button"
                    onClick={() => remove(i)}
                    className="w-full h-8 rounded-md border border-red-300 text-red-600 text-sm"
                  >
                    حذف عکس
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </FieldArray>
    </div>
  );
}
