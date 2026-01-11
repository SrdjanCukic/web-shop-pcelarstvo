import { useState } from "react";

export interface CartItem {
	id: string;
	name: string;
	price: number;
	quantity: number;
}

export function useCart() {
	const [cart, setCart] = useState<CartItem[]>([]);

	const addToCart = (product: any) => {
		setCart((prevCart) => {
			const existingItem = prevCart.find(
				(item) => item.id === product.id
			);
			if (existingItem) {
				return prevCart.map((item) =>
					item.id === product.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				);
			}
			return [...prevCart, { ...product, quantity: 1 }];
		});
	};

	const removeFromCart = (productId: string) => {
		setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
	};

	return {
		cart,
		addToCart,
		removeFromCart,
		cartCount: cart.length,
	};
}
