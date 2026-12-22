import axios from "@/lib/axios";
import { fetchJson } from "@/lib/fetchJson";

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function buildQuery(params = {}) {
  const qs = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;

    if (key === "attributes" && typeof value === "object") {
      for (const [attrId, vals] of Object.entries(value)) {
        String(vals)
          .split(",")
          .filter(Boolean)
          .forEach((v) => {
            qs.append(`attributes[${attrId}][]`, v);
          });
      }
      continue;
    }

    if (["categories", "sizes", "colors", "fabrics"].includes(key)) {
      String(value)
        .split(",")
        .filter(Boolean)
        .forEach((v) => qs.append(`${key}[]`, v));
      continue;
    }

    qs.set(key, value);
  }

  return qs.toString();
}

export async function getFiltredProducts(searchParams) {
  const qs = buildQuery(searchParams);
  const res = await fetch(`${API_BASE_URL}/api/products?${qs}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(
      res?.message || res?.error || `Request failed with status ${res.status}`,
    );
  }

  return res.json();
}

export async function getFilters() {
  const res = await fetch(`${API_BASE_URL}/api/products/filters`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok)
    return {
      categories: [],
      sizes: [],
      colors: [],
      fabrics: [],
      attributes: [],
      price_range: { min: 0, max: 0 },
    };
  return res.json();
}
export async function getPaymentByAuthority(authority) {
  return fetchJson(`payment/authority/${authority}`);
}
const csrf = () => axios.get("/sanctum/csrf-cookie");
export async function toggleWishlist(productId) {
  await csrf();

  const { data } = await axios.post(`/api/favorite/${productId}`);

  return data;
}

// (productId) {
//   await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/favorite/${productId}`, {
//     method: 'POST',
//     headers: {
//       Authorization: `Bearer ${token}`,
//       'Content-Type': 'application/json',
//     },
//   });
// }
