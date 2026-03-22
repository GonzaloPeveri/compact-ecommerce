import { Product } from "./types";

export const products: Product[] = [
    {
        id: "1",
        name: "Headphones",
        slug: "headphones",
        price: 99,
        colors: ["Red", "Orange", "Purple"],
        selectedColor: 0,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "High quality headphones"
    },
    {
        id: "2",
        name: "Keyboard",
        slug: "keyboard",
        price: 79,
        colors: ["White", "Black"],
        selectedColor: 0,
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Mechanical keyboard"
    },
    {
        id: "3",
        name: "Mouse",
        slug: "mouse",
        price: 49,
        colors: ["Black"],
        selectedColor: 0,
        image: "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Gaming mouse"
    }
];