"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";


export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, total } = useCart();

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Cart</h2>

            {cart.map(item => (
                <div key={item.id} className="flex justify-between mb-2">
                    <div>
                        {item.name} (${item.price})
                    </div>

                    <input
                        type="number"
                        value={item.quantity}
                        onChange={e => updateQuantity(item.id, Number(e.target.value))}
                        className="w-16 border"
                    />

                    <button onClick={() => removeFromCart(item.id)}>X</button>
                </div>
            ))}

            <h3 className="mt-4">Total: ${total}</h3>

            <Link href="/checkout" className="text-blue-500">
                Go to Checkout
            </Link>
        </div>
    );
}