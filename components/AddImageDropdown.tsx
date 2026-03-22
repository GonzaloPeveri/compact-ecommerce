"use client";

import { useState, useRef, useEffect } from "react";
import { images } from "@/lib/images";

export default function AddImageDropdown({ selectedImage, setSelectedImage, changeImage, showImage, setShowImage, openImageDropdown, setOpenImageDropdown }) {

    const ref = useRef(null);

    // cerrar al hacer click afuera
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpenImageDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const sImg = (selectedImage > -1);

    return (
        <div className="relative block" ref={ref}>
            <button
                onClick={() => setOpenImageDropdown(!openImageDropdown)}
                className={`border border-black p-2 w-full mb-2 text-left
                ${sImg ? 'text-black' : 'text-[#9ca3af]'}
                `}
            >
                {sImg ? "Image:" + images[selectedImage].name : "Add Image"}

            </button>
            {openImageDropdown && (
                <div className="absolute w-48 bg-white border shadow">
                    <ul className="flex flex-col">
                        {images.map((image, index) => (
                            <li key={image.id} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => {
                                setOpenImageDropdown(false);
                                changeImage(index)
                            }}
                                onMouseEnter={() => setShowImage(index)}
                                onMouseLeave={() => setShowImage(selectedImage)}
                            >
                                {image.name}
                            </li>

                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}