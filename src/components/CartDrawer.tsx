"use client";

import { useCart } from "@/lib/store";
import { createCheckout } from "@/lib/shopify";
import Image from "next/image";
import { useState } from "react";

export default function CartDrawer() {
    const { cart, isCartOpen, toggleCart, removeFromCart } = useCart();
    const [isLoading, setIsLoading] = useState(false);

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            const checkoutUrl = await createCheckout(cart);
            if (checkoutUrl) {
                window.location.href = checkoutUrl;
            }
        } catch (error) {
            console.error("Error creating checkout:", error);
            alert("Error creating checkout. Check console.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Black backdrop */}
            <div className="absolute inset-0 bg-black/50" onClick={toggleCart} />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-white h-full shadow-xl p-6 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Your Cart</h2>
                    <button onClick={toggleCart} className="text-gray-500 hover:text-black">
                        Close
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-6">
                    {cart.length === 0 ? (
                        <p className="text-gray-500">Your cart is empty.</p>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="relative w-20 h-20 bg-gray-100 rounded-md">
                                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-medium">{item.title}</h3>
                                    <p className="text-gray-500">${item.price}</p>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-sm text-red-500 mt-1"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t pt-4 mt-4">
                    <button
                        onClick={handleCheckout}
                        disabled={isLoading}
                        className="w-full bg-black text-white py-4 rounded-full font-bold hover:opacity-90 disabled:opacity-50"
                    >
                        {isLoading ? "Redirecting..." : "Checkout"}
                    </button>
                </div>
            </div>
        </div>
    );
}
