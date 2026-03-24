"use server";

import { getDb } from "@/lib/db";
import { Product } from "@/lib/types";
import { products as sampleProducts } from "@/lib/data";

export async function seedProducts() {
    const db = await getDb();
    const count = await db.collection("products").countDocuments();
    if (count === 0) {
        // Clone the sample products to avoid mutating the original array with _id
        const productsToInsert = sampleProducts.map(p => ({ ...p }));
        await db.collection("products").insertMany(productsToInsert);
    }
}

export async function getProducts(): Promise<Product[]> {
    const db = await getDb();
    const products = await db.collection("products").find({}).toArray();
    
    // Remove MongoDB _id from the returned objects to avoid hydration errors 
    // and match the Product type strictly.
    return products.map(p => {
        const { _id, ...rest } = p;
        return rest as Product;
    });
}

export async function createProduct(product: Product) {
    const db = await getDb();
    // Do not return raw db results that might not be serializable
    const result = await db.collection("products").insertOne(product);
    return { success: true, insertedId: result.insertedId.toString() };
}

export async function deleteProduct(id: string) {
    const db = await getDb();
    await db.collection("products").deleteOne({ id });
    return { success: true };
}
