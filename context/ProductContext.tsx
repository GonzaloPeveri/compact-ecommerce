"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/types";
import { createProduct, deleteProduct } from "@/lib/actions/product.actions";

type ProductContextType = {
    products: Product[];
    addProduct: (product: Product) => void;
    deleteProduct: (id: string) => void;
};

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children, initialProducts }: { children: ReactNode; initialProducts: Product[] }) {
    const [products, setProducts] = useState<Product[]>(initialProducts);

    const handleAddProduct = async (product: Product) => {
        // Optimistic UI update
        setProducts((prev) => [...prev, product]);
        
        // Update DB
        try {
            await createProduct(product);
        } catch (error) {
            console.error("Failed to add product to DB", error);
        }
    };

    const handleDeleteProduct = async (id: string) => {
        // Optimistic UI update
        setProducts((prev) => prev.filter((p) => p.id !== id));
        
        // Update DB
        try {
            await deleteProduct(id);
        } catch (error) {
            console.error("Failed to delete product from DB", error);
        }
    };

    return (
        <ProductContext.Provider value={{ products, addProduct: handleAddProduct, deleteProduct: handleDeleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProducts must be used inside provider");
    return context;
}