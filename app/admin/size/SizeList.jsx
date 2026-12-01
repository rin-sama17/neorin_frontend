"use client";

import Link from "next/link";
import Table from "@/common/other/Table";
import ConfirmAllert from "@/common/other/ConfirmAllert";
import { Pencil } from "lucide-react";
import DeleteSize from "./delete/DeleteSize";

const HEADERS = ["#", "نام", "ابعاد (سانتی‌متر)", "وضعیت", "ترتیب", ""];

export default function SizeList({ sizes }) {
  if (!sizes?.length) {
    return (
      <Table headers={HEADERS}>
        <tr>
          <td
            colSpan={HEADERS.length}
            className="px-3 py-8 text-center text-sm text-slate-500"
          >
            سایزی ثبت نشده است
          </td>
        </tr>
      </Table>
    );
  }

  return (
    <Table headers={HEADERS}>
      {sizes.map((size) => {
        const active = Number(size.is_active) === 1;
        const hasDimensions = size.width || size.height;

        return (
          <tr
            key={size.id}
            className="border-b hover:bg-slate-50 transition-colors"
          >
            <td className="px-3 py-3 text-sm">{size.id}</td>

            <td className="px-3 py-3">
              <p className="font-medium text-sm">{size.name}</p>
            </td>

            <td className="px-3 py-3 text-sm text-slate-600">
              {hasDimensions
                ? `${size.width ?? "-"} × ${size.height ?? "-"}`
                : "-"}
            </td>

            <td className="px-3 py-3">
              <span
                className={`inline-flex px-2 py-1 rounded-full text-xs ${
                  active
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {active ? "فعال" : "غیرفعال"}
              </span>
            </td>

            <td className="px-3 py-3 text-sm text-slate-600">
              {size.sort ?? "-"}
            </td>

            <td className="px-3 py-3">
              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/size/edit/${size.id}`}
                  className="icon-btn hover:text-blue-600 hover:bg-blue-50"
                >
                  <Pencil size={16} />
                </Link>
                <DeleteSize sizeName={size.name} sizeId={size.id} />
              </div>
            </td>
          </tr>
        );
      })}
    </Table>
  );
}
