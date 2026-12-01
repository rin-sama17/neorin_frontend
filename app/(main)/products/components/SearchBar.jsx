"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { useFilterParams } from "@/lib/useFilterParams";

export default function SearchBar({ compact = false }) {
  const { get, set } = useFilterParams();
  const [value, setValue] = useState(get("search"));

  useEffect(() => setValue(get("search")), []); // eslint-disable-line

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (value !== get("search")) set({ search: value || null });
    }, 400);
    return () => clearTimeout(timeout);
  }, [value]); // eslint-disable-line

  return (
    <div
      className={`mb-2 flex items-center gap-2 bg-gray-100 rounded-full border-2 border-gray-300 active:border-primary/50 px-4 ${
        compact ? "h-10 w-full" : "h-11 w-full max-w-md"
      }`}
    >
      <Search size={16} className="text-gray-400 shrink-0" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="جستجوی محصول، مثلاً روتختی..."
        className="bg-transparent flex-1 outline-none text-sm text-primary placeholder:text-gray-400"
      />
      {value && (
        <button type="button" onClick={() => setValue("")} className="shrink-0">
          <X size={14} className="text-gray-400" />
        </button>
      )}
    </div>
  );
}
