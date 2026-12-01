"use client";

import CartList from "@/components/cart/CartList";
import CartSummary from "@/components/cart/CartSummary";
import EmptyCart from "@/components/cart/EmptyCart";
import { useCartContext } from "@/context/CartContext";

const CartPage = () => {
  const { cart } = useCartContext();

  if (!cart) {
    return (
      <div className="container py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
        <div className="lg:col-span-2 space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-slate-100" />
          ))}
        </div>
        <div className="h-56 rounded-2xl bg-slate-100" />
      </div>
    );
  }

  if (!cart.items?.length) return <EmptyCart />;

  return (
    <div className="container py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <div className="lg:col-span-2">
        <CartList items={cart.items} />
      </div>
      <CartSummary cart={cart} />
    </div>
  );
};

export default CartPage;
