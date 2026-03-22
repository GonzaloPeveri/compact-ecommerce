"use client";

import { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useProducts } from "@/context/ProductContext";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <Link href={`/product/${product.slug}`}>
        <Image src={product.image} width={300} height={300} className="w-full h-48 object-cover rounded" alt="Placeholder naranja" unoptimized />
      </Link>
      <h2 className="mt-2 font-semibold">{product.name}</h2>
      <p>${product.price}</p>
      <p>Colors: {product.colors.map(c => c).join(', ')}</p>
      <Link href={`/product/${product.slug}`} className="text-blue-500">
        View Details
      </Link>
    </div>
  );
}