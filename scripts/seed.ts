import { products } from "@/lib/data";
import { getDb } from "@/lib/db";

async function seed() {
    try {
        const db = await getDb();
        await db.collection("products").deleteMany({});

        const result = await db.collection("products").insertMany(products);

        console.log(`Inserted ${result.insertedCount} products`);
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

seed();