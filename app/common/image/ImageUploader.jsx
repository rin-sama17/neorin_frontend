"use client";

import React, { useEffect, useState } from "react";
import InputError from "@/common/inputs/InputError";
import ShowImage from "./ShowImage";

const ImageUploader = ({
  value,
  name,
  setFieldValue,
  multiple = false,
  heightClass = "h-56",
}) => {
  console.log(value);
  const isFile = typeof File !== "undefined" && value instanceof File;
  const [filePreview, setFilePreview] = useState(null);

  // آدرس موقت فقط یک بار برای هر فایل ساخته می‌شود و بعد آزاد می‌شود
  useEffect(() => {
    if (!isFile) {
      setFilePreview(null);
      return;
    }
    const url = URL.createObjectURL(value);
    setFilePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [isFile, value]);

  const src = isFile ? filePreview : typeof value === "string" ? value : null;

  const clear = () => {
    setFieldValue(name, "");
    const input = document.getElementById(name);
    if (input) input.value = "";
  };

  return (
    <div className="w-full">
      <div
        className={`relative ${heightClass} rounded-2xl group overflow-hidden border border-slate-200 transition-all hover:border-slate-300`}
      >
        {value ? (
          <>
            {src && (
              <ShowImage
                width={300}
                height={300}
                isFile={isFile}
                src={src}
                className="absolute w-full h-full inset-0 bg-center object-cover"
              />
            )}
            <button
              type="button"
              aria-label="حذف تصویر"
              className="absolute z-10 inset-0 bg-white/70 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:bg-transparent [@media(hover:none)]:items-start [@media(hover:none)]:justify-end [@media(hover:none)]:p-2 transition-opacity duration-200 flex items-center justify-center gap-2 text-red-600"
              onClick={clear}
            >
              <span className="flex items-center gap-2 [@media(hover:none)]:bg-white/90 [@media(hover:none)]:rounded-full [@media(hover:none)]:px-3 [@media(hover:none)]:py-1.5 [@media(hover:none)]:text-xs [@media(hover:none)]:shadow">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
                حذف تصویر
              </span>
            </button>
          </>
        ) : (
          <label
            htmlFor={name}
            className="h-full w-full flex flex-col items-center justify-center cursor-pointer bg-slate-50 hover:bg-slate-100 transition"
          >
            <svg
              className="w-10 h-10 text-slate-300 mb-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span className="text-sm text-slate-500">انتخاب تصویر</span>
            <span className="text-xs text-slate-400 mt-1">JPG, PNG, WEBP</span>
          </label>
        )}
        <input
          hidden
          id={name}
          name={name}
          type="file"
          multiple={multiple}
          accept="image/*"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) setFieldValue(name, file);
          }}
        />
      </div>
      <InputError name={name} />
    </div>
  );
};

export default React.memo(ImageUploader);
