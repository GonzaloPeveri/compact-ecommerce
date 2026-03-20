"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function CheckoutPage() {
    const { total } = useCart();
    const [success, setSuccess] = useState(false);

    const handleCheckout = () => {
        setTimeout(() => {
            setSuccess(true);
        }, 1000);
    };

    if (success) {
        return <h2 className="text-green-600">Payment successful 🎉</h2>;
    }

    return (
        <div>
            <h2 className="text-xl font-bold">Checkout</h2>
            <p>Total: ${total}</p>

            <button
                onClick={handleCheckout}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
                Pay Now
            </button>
        </div>
    );
}