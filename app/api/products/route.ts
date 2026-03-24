import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const db = await getDb();

        const result = await db.collection("products").insertOne({
            name: body.name,
            price: body.price,
            createdAt: new Date(),
        });

        return NextResponse.json({ success: true, id: result.insertedId });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: "Failed to create product" },
            { status: 500 }
        );
    }
}