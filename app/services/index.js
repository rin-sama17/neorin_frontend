'use server';

import { fetchJson } from '@/lib/fetchJson';

export async function getProducts() {
  return fetchJson('products');
}
export async function getProduct(id) {
  return fetchJson(`products/${id}`);
}

export async function getPages() {
  return fetchJson('pages');
}

export async function getCities() {
  return fetchJson('cities');
}
export async function getCity(id) {
  return fetchJson(`cities/${id}`);
}

export async function getSliders() {
  return fetchJson('sliders');
}

export async function getCategories() {
  return fetchJson('categories');
}

export async function getFabrics() {
  return fetchJson('fabrics');
}

export async function getWishlistIds() {
  return fetchJson('favorite/ids');
}

export async function getWishlist() {
  return fetchJson('favorite');
}
export async function getCustomProducts() {
  return fetchJson('custom-products');
}

export async function getHistory() {
  return fetchJson('panel/history');
}
