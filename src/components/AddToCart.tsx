"use client"; // <--- This is required for interactivity

import { useCart } from "@/lib/store";

interface ProductProps {
    id: string;
    title: string;
    price: string;
    image: string;
}

export default function AddToCart({ product }: { product: ProductProps }) {
    const addToCart = useCart((state) => state.addToCart);

    const handleAdd = () => {
        addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1,
        });
    };

    return (
        <button
            onClick={handleAdd}
            className="bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition-opacity w-full md:w-auto"
        >
            Add to Cart
        </button>
    );
}
