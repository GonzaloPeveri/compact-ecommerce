"use client";

import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-4 bg-black text-white px-4 py-2 rounded cursor-pointer"
    >
      Add to Cart
    </button>
  );
}
