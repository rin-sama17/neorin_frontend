import { fetchJson } from '@/lib/fetchJson';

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
