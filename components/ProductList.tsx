'use client'
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/context/ProductContext";

export default function ProductList() {
    const { products } = useProducts();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products?.map(p => (
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
    );
}