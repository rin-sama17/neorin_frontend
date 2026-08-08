const CartHeader = ({ cart }) => (
    <div className="mb-6">
        <h1 className="text-xl font-bold text-text-primary">سبد خرید</h1>
        <p className="mt-1 text-sm text-text-secondary">
            {cart.items.length} آیتم — {cart.count} کالا
        </p>
    </div>
)

export default CartHeader
