'use server';

import { fetchJson } from '@/lib/fetchJson';

export async function getUser(id) {
  return fetchJson(`admin/users/user/${id}`);
}

export async function getUsers() {
  return fetchJson(`admin/users/user`);
}

export async function getRoles() {
  return fetchJson(`admin/roles`);
}

export async function getRole(id) {
  return fetchJson(`admin/roles/${id}`);
}

export async function getPermissions() {
  return fetchJson(`admin/permission`);
}

export async function getSliders() {
  return fetchJson(`admin/content/slider`);
}

export async function getSlider(id) {
  return fetchJson(`admin/content/slider/${id}`);
}

export async function getAttribute(id) {
  return fetchJson(`admin/product/category-attribute/${id}`);
}

export async function getAttributes() {
  return fetchJson(`admin/product/category-attribute`);
}

export async function getCategories() {
  return fetchJson(`admin/product/category`);
}

export async function getCategory(id) {
  return fetchJson(`admin/product/category/${id}`);
}

export async function getCategoryValues() {
  return fetchJson(`admin/product/category-value`);
}

export async function getCategoryValue(id) {
  return fetchJson(`admin/product/category-value/${id}`);
}

export async function getPages() {
  return fetchJson(`admin/content/page`);
}

export async function getPage(id) {
  return fetchJson(`admin/content/page/${id}`);
}

export async function getProducts() {
  return fetchJson(`admin/product/products`);
}

export async function getProduct(id) {
  return fetchJson(`admin/product/products/${id}`);
}

export async function getFabrics() {
  return fetchJson(`admin/product/fabrics`);
}

export async function getFabric(id) {
  return fetchJson(`admin/product/fabrics/${id}`);
}

export async function getColors() {
  return fetchJson(`admin/product/colors`);
}

export async function getColor(id) {
  return fetchJson(`admin/product/colors/${id}`);
}

export async function getDiscounts() {
  return fetchJson(`admin/product/discounts`);
}

export async function getDiscount(id) {
  return fetchJson(`admin/product/discounts/${id}`);
}

export async function getSizes() {
  return fetchJson(`admin/product/sizes`);
}

export async function getSize(id) {
  return fetchJson(`admin/product/sizes/${id}`);
}

export async function getCities() {
  return fetchJson(`cities`);
}

export async function getSettings() {
  return fetchJson(`admin/setting`);
}

export async function getCustomProducts() {
  return fetchJson(`admin/custom-products`);
}

export async function getCalculationProfiles() {
  return fetchJson(`admin/calculation-profiles`);
}
