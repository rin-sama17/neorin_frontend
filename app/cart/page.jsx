'use client';
import CartList from '@/components/cart/CartList';
import CartSummary from '@/components/cart/CartSummary';
import EmptyCart from '@/components/cart/EmptyCart';
import { useCart } from '@/hooks/useCart';
import { useCartMutations } from '@/hooks/useCartMutations';

const CartPage = () => {
  const { cart, isLoading } = useCart();
  const { updateQty, removeItem, clearCart } = useCartMutations();

  if (isLoading)
    return <div className='container py-24 animate-pulse'>...</div>;
  if (!cart?.items?.length) return <EmptyCart />;

  return (
    <>
      <CartList
        items={cart.items}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
      />
      <CartSummary cart={cart} />
    </>
  );
};

export default CartPage;
