import { redirect } from "next/navigation";
import { fetchJson } from "@/lib/fetchJson";
import OrdersList from "../components/OrderList";

const first = (value) => (Array.isArray(value) ? value[0] : value);

function parsePage(value) {
  const n = Number.parseInt(first(value), 10);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

function buildQuery({ status, page }) {
  const params = new URLSearchParams();
  if (status && status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

async function getOrders({ status, page }) {
  return fetchJson(`orders${buildQuery({ status, page })}`);
}

export default async function OrdersPage({ searchParams }) {
  const sp = await searchParams;
  const status = first(sp.status) || "all";
  const page = parsePage(sp.page);

  const { data: orders = [], meta } = await getOrders({ status, page });

  const totalPages = meta?.last_page ?? 1;

  // صفحه‌ی خارج از محدوده → برگرد به آخرین صفحه
  if (page > totalPages) {
    redirect(`/dashboard/orders${buildQuery({ status, page: totalPages })}`);
  }

  return (
    <OrdersList
      orders={orders}
      activeStatus={status}
      currentPage={meta?.current_page ?? page}
      totalPages={totalPages}
    />
  );
}
