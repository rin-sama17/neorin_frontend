import { cookies } from 'next/headers';
import { apiFetch } from '../services/api';

export async function getCart() {
  return apiFetch('/cart', { tags: ['cart'], cache: 'no-store' });
}

export async function addCartItem({
  productId,
  sizeId,
  fabricIds,
  attributes,
  quantity,
}) {
  const data = await apiFetch('/cart/items', {
    method: 'POST',
    body: {
      product_id: productId,
      size_id: sizeId,
      fabric_ids: fabricIds,
      attributes,
      quantity,
    },
  });
  await persistGuestCartToken(data);
  return data;
}

export async function updateCartItemQuantity(itemId, quantity) {
  return apiFetch(`/cart/items/${itemId}`, {
    method: 'PATCH',
    body: { quantity },
  });
}

export async function removeCartItem(itemId) {
  return apiFetch(`/cart/items/${itemId}`, { method: 'DELETE' });
}

export async function clearCart() {
  return apiFetch('/cart', { method: 'DELETE' });
}

export async function applyCoupon(code) {
  return apiFetch('/cart/coupon', {
    method: 'POST',
    body: { code },
  });
}

export async function removeCoupon() {
  return apiFetch('/cart/coupon', { method: 'DELETE' });
}

export async function mergeGuestCart() {
  const cookieStore = await cookies();
  const cartToken = cookieStore.get('cart_token')?.value;
  if (!cartToken) return null;

  const data = await apiFetch('/cart/merge', {
    method: 'POST',
    body: { cart_token: cartToken },
  });
  cookieStore.delete('cart_token');
  return data;
}

async function persistGuestCartToken(data) {
  if (data?.cart_token) {
    const cookieStore = await cookies();
    cookieStore.set('cart_token', data.cart_token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    });
  }
}
