"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/types";
import { products as productsData } from "@/lib/data";

type ProductContextType = {
    products: Product[];
    addProduct: (product: Product) => void;
    deleteProduct: (id: string) => void;
};

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>(productsData);

    const addProduct = (product: Product) => {
        setProducts((prev) => [...prev, product]);
    };

    const deleteProduct = (id: string) => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProducts must be used inside provider");
    return context;
}