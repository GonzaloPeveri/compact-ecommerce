"use client";

import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { notFound } from "next/navigation";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";

export default function ProductDetail() {
    const { products } = useProducts();
    const params = useParams();
    const slug = params.slug;
    const { addToCart } = useCart();

    const product = products.find((p) => p.slug === slug);

    if (!product) return notFound();

    return (
        <div className="p-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Image
                width={300}
                height={300}
                src={product.image}
                unoptimized
                alt={product.name}
                className="w-full h-80 object-cover rounded-xl"
            />

            <div>
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-2xl font-semibold mb-4">${product.price}</p>

                <button
                    onClick={() => addToCart(product)}
                    className="bg-black text-white px-6 py-3 rounded-xl cursor-pointer"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}