const options = {
  method: 'GET',
  headers: { Accept: 'application/json' },
  cache: 'no-store',
};

export async function fetchJson(url) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/${url}`,
      options,
    );
    const data = await res.json().catch(() => null);
    if (!res.ok) {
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

export async function getProducts(params = '') {
  return fetchJson(`products${params ? `?${params}` : ''}`);
}
export async function getProduct(slug) {
  return fetchJson(`products/${slug}`);
}
export async function getProductFilters() {
  return fetchJson('products/filters');
}
export async function getCategories() {
  return fetchJson('categories');
}
export async function getFabrics() {
  return fetchJson('fabrics');
}
export async function getColors() {
  return fetchJson('colors');
}
export async function getSizes() {
  return fetchJson('sizes');
}
export async function getCustomProducts() {
  return fetchJson('custom-products');
}
export async function getCustomProduct(slug) {
  return fetchJson(`custom-products/${slug}`);
}
export async function getOrders() {
  return fetchJson('orders');
}
export async function getOrder(id) {
  return fetchJson(`orders/${id}`);
}
export async function getCities(stateId) {
  return fetchJson(`cities${stateId ? `?state_id=${stateId}` : ''}`);
}
export async function getSliders() {
  return fetchJson('home/sliders');
}
