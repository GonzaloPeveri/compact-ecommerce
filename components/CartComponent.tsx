"use client";
import { useCart } from "@/context/CartContext";

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, total } = useCart();

    return (
        <div>
            <h2 className="text-xl font-bold">Cart</h2>
            {cart.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                    <p>{item.name}</p>
                    <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    />
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
            ))}
            <h3>Total: ${total}</h3>
        </div>
    );
}