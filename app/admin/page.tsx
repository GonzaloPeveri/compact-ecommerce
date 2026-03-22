"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { images } from "@/lib/images";
import { useProducts } from "@/context/ProductContext";
import AddImageDropdown from "@/components/AddImageDropdown";
import slugify from "slugify";
import Image from "next/image";

export default function AdminPage() {
    const { products, addProduct, deleteProduct } = useProducts();
    const [selectedImage, setSelectedImage] = useState(-1);
    const [showImage, setShowImage] = useState(-1);
    const [openImageDropdown, setOpenImageDropdown] = useState(false);


    const [newProduct, setNewProduct] = useState<Product>({
        id: "",
        name: "",
        slug: "slugger",
        price: 0,
        colors: ["Black"],
        selectedColor: 0,
        description: "",
        image: "",
    });

    const changeImage = (index: number) => {

        setNewProduct({ ...newProduct, image: images[index].image });
        setSelectedImage(index);
    }

    // ➕ ADD PRODUCT

    const handleAdd = () => {
        if (!newProduct.name) return;

        const productToAdd = {
            ...newProduct,
            id: Date.now().toString(),
        };
        addProduct(productToAdd);

        /*
        setProducts((prev) => [...prev, productToAdd]);
        */

        setNewProduct({
            id: "",
            name: "",
            price: 0,
            slug: "",
            colors: ["Black"],
            selectedColor: 0,
            description: "",
            image: "",
        });
    };

    // ❌ DELETE PRODUCT
    const handleDelete = (id: string) => {
        deleteProduct(id);
        /*
        setProducts((prev) => prev.filter((p) => p.id !== id));*/
    };



    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

            {/* FORM */}
            <div className="border p-4 rounded-xl mb-6">
                <h2 className="font-semibold mb-3 cursor-pointer">Add Product</h2>

                <input
                    placeholder="Name"
                    className="border p-2 w-full mb-2"
                    onChange={(e) =>
                        setNewProduct({ ...newProduct, name: e.target.value, slug: slugify(e.target.value, { lower: true, strict: true }) })
                    }
                />

                <input
                    placeholder="Price"
                    type="number"
                    className="border p-2 w-full mb-2"
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            price: Number(e.target.value),
                        })
                    }
                />
                <AddImageDropdown openImageDropdown={openImageDropdown} setOpenImageDropdown={setOpenImageDropdown} selectedImage={selectedImage} setSelectedImage={setSelectedImage} changeImage={changeImage} showImage={showImage} setShowImage={setShowImage} />

                {/* Image Panel */}
                <div className={`border h-[200px] flex w-[200px] mb-2 w-[200px] ${openImageDropdown ? "ml-[200px]" : ""}`}>
                    {showImage > -1 &&
                        <Image src={images[showImage].image} alt={images[showImage].name}
                            width={200}
                            height={200}
                        />

                    }
                </div>


                <textarea
                    placeholder="Description"
                    className="border p-2 w-full mb-2 h-[120px] resize-none"
                    onChange={(e) =>
                        setNewProduct({
                            ...newProduct,
                            description: e.target.value,
                        })
                    }
                />

                <button
                    onClick={handleAdd}
                    className="bg-green-600 text-white px-4 py-2 rounded cursor-pointer"
                >
                    Add Product
                </button>
            </div>

            {/* LIST */}
            <div className="grid gap-4">
                {products.map((p) => (
                    <div
                        key={p.id}
                        className="border p-4 rounded-xl flex justify-between items-center"
                    >
                        <div>
                            <h2 className="font-semibold">{p.name}</h2>
                            <p>${p.price}</p>
                        </div>

                        <button
                            onClick={() => handleDelete(p.id)}
                            className="text-red-500"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}