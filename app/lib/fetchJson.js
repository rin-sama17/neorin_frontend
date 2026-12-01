"use server";

import { cookies } from "next/headers";

export async function fetchJson(url, init = {}) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  const xsrfToken = cookieStore.get("XSRF-TOKEN")?.value;
  const frontendUrl =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/${url}`,
      {
        method: "GET",
        cache: "no-store",
        ...init,
        headers: {
          Accept: "application/json",
          ...(cookieHeader && { Cookie: cookieHeader }),
          ...(xsrfToken && { "X-XSRF-TOKEN": xsrfToken }), // ← decodeURIComponent حذف شد، توضیح پایین
          Origin: frontendUrl,
          Referer: frontendUrl,
          ...init.headers,
        },
      },
    );

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      console.log("backend rejected:", res.status, data);
      throw new Error(
        data?.message ||
          data?.error ||
          `Request failed with status ${res.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
