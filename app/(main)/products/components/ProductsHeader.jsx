"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import GridToggle from "./GridToggle";
import MobileFilterDrawer from "./MobileFilterDrawer";

export default function ProductsHeader({ total, categoryName, filters }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
        <Link href="/" className="hover:text-primary">
          خانه
        </Link>
        <ChevronLeft size={12} />
        <span className="text-primary">{categoryName || "همه محصولات"}</span>
      </div>

      <div className="flex items-center justify-between gap-3 mb-4">
        <h1 className="text-lg md:text-xl font-semibold text-primary">
          {categoryName || "همه محصولات"}
          <span className="text-sm text-gray-400 font-normal mr-2">
            ({total} محصول)
          </span>
        </h1>
      </div>

      <SearchBar compact />
      <div className="flex items-center gap-2">
        <MobileFilterDrawer filters={filters} />
        <SortDropdown />
        {/* <GridToggle /> */}
      </div>
    </div>
  );
}
