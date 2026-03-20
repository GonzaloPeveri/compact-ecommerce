"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const { cart } = useCart();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="flex justify-between items-center p-4 border-b">
            <Link href="/" className="text-xl font-bold">
                DevStore
            </Link>

            <div className="flex items-center gap-4">
                <Link href="/" className="hover:underline">
                    Products
                </Link>

                <div className="relative">
                    <span className="text-lg">🛒</span>
                    {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                            {totalItems}
                        </span>
                    )}
                </div>
            </div>
        </nav>
    );
}