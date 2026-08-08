'use client';

import { useCart } from './useCart';

export function useCartMutations({
  item,
  slug,
  product,
  selectedSize,
  selectedAttributes = [],
}) {
  const { cart, addToCart, updateQty, removeItem, loading } = useCart();
  const cartItem = item ?? cart?.items?.find((i) => i.slug === slug);
  const quantity = cartItem?.quantity ?? 0;
  const stock = product.stock ?? 0;
  const inCart = !!cartItem;
  const canIncrease = quantity < stock;
  console.log(cartItem, quantity, stock, inCart, canIncrease);
  const add = () => {
    if (!canIncrease || loading) return;
    addToCart({
      item_type: 'product',
      product_id: product.id,
      size_id: selectedSize ?? null,
      quantity: 1,
      fabric_ids: [],
      attributes: selectedAttributes ?? [],
    });
  };

  const increase = () => {
    if (!canIncrease || loading) return;
    console.log(item);
    addToCart({
      item_type: item.item_type,
      product_id: item.product?.id,
      size_id: item.size?.id ?? null,
      quantity: 1,
      fabric_ids: item.fabrics?.map((f) => f.id) ?? [],
      attributes:
        item.attributes?.map((a) => ({
          attribute_id: a.attribute_id,
          value_id: a.value_id,
        })) ?? [],
    });
  };

  const decrease = () => {
    if (item.quantity === 1) {
      removeItem(item.id);
      return;
    }
    updateQty(item.id, item.quantity - 1);
  };

  const remove = () => {
    if (loading || !cartItem) return;
    removeItem(cartItem.id);
  };

  return {
    cart,
    cartItem,
    quantity,
    stock,
    inCart,
    add,
    canIncrease,
    loading,
    increase,
    decrease,
    remove,
  };
}
