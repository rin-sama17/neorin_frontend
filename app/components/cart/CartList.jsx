'use client'

import { CartItem } from './CartItem'
import { AnimatePresence } from 'framer-motion'

const CartList = ({ items }) => {
    return (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <AnimatePresence mode="popLayout">
                {items.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
            </AnimatePresence>
        </div>
    )
}

export default CartList
