import { create } from 'zustand';

interface CartItem {
    id: string;
    title: string;
    price: string;
    image: string;
    quantity: number;
}

interface CartState {
    cart: CartItem[];
    isCartOpen: boolean;
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    toggleCart: () => void;
}

export const useCart = create<CartState>((set) => ({
    cart: [],
    isCartOpen: false,

    toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

    addToCart: (item) =>
        set((state) => {
            // Check if item already exists
            const existingItem = state.cart.find((i) => i.id === item.id);

            if (existingItem) {
                // If yes, just increase quantity
                return {
                    cart: state.cart.map((i) =>
                        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                    isCartOpen: true, // Open cart when adding
                };
            }

            // If no, add new item
            return {
                cart: [...state.cart, { ...item, quantity: 1 }],
                isCartOpen: true
            };
        }),

    removeFromCart: (id) =>
        set((state) => ({
            cart: state.cart.filter((item) => item.id !== id),
        })),
}));
