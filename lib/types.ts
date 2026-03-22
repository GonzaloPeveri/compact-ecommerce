// ======================
// lib/types.ts
// ======================
export type Product = {
    id: string;
    name: string;
    colors: string[];
    selectedColor: number;
    slug: string;
    price: number;
    image: string;
    description: string;
};

export type Image = {
    id: string;
    name: string;
    image: string;
};