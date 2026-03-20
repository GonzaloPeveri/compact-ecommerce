/*
import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import Image from "next/image";

export default function ProductDetail({ params }: { params: { id: string } }) {
    const product = products.find(p => p.id === params.id);

    if (!product) return notFound();

    return (
        <div className="bg-white p-6 rounded-xl shadow">
            <Image src={product.image} width={300} height={300} className="w-full h-64 object-cover rounded" alt="Placeholder naranja" unoptimized />
            <h1 className="text-xl font-bold mt-4">{product.name}</h1>
            <p className="mt-2">{product.description}</p>
            <p className="mt-2 font-semibold">${product.price}</p>
            <AddToCartButton product={product} />
        </div>
    );
}*/

"use client";

import { useParams } from "next/navigation";
import { products } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { notFound } from "next/navigation";
import Image from "next/image";

export default function ProductDetail() {
    const { id } = useParams(); // ✅ esto reemplaza params.id
    const { addToCart } = useCart();

    const product = products.find((p) => p.id === id);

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