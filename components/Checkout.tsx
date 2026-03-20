"use client";
import { useCart } from "@/context/CartContext";

export function Checkout() {
    const { total } = useCart();

    const handleCheckout = () => {
        alert(`Payment successful. Total: $${total}`);
    };

    return (
        <button
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-2 mt-4"
        >
            Checkout
        </button>
    );
}