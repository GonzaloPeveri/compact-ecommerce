"use client";

import { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="bg-white rounded-xl shadow p-4">
            <Image src={product.image} width={300} height={300} className="w-full h-48 object-cover rounded" alt="Placeholder naranja" unoptimized />
            <h2 className="mt-2 font-semibold">{product.name}</h2>
            <p>${product.price}</p>
            <Link href={`/product/${product.id}`} className="text-blue-500">
                View Details
            </Link>
        </div>
    );
}