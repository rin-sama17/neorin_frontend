const formatter = new Intl.NumberFormat('fa-IR')

const CartItemPrice = ({ item }) => {
    const unitPrice = item.price
    const totalPrice = item.price * item.quantity

    return (
        <div className="flex items-end justify-between pt-4">
            <div>
                {item.quantity > 1 && (
                    <p className="text-xs text-slate-400">
                        {formatter.format(unitPrice)} تومان × {item.quantity}
                    </p>
                )}

                <p className="mt-1 text-lg font-bold text-slate-900">
                    {formatter.format(totalPrice)}
                    <span className="mr-1 text-sm font-normal text-slate-500">
                        تومان
                    </span>
                </p>
            </div>

            {item.discount > 0 && (
                <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                    {formatter.format(item.discount)} تومان تخفیف
                </span>
            )}
        </div>
    )
}

export default CartItemPrice
