import Cart from "../components/Cart";
import type { CartItem } from "../hooks/useCart";

interface CartPageProps {
	items: CartItem[];
	onRemove: (productId: string) => void;
	onClose: () => void;
	onCheckout: () => void;
}

export default function CartPage({
	items,
	onRemove,
	onClose,
	onCheckout,
}: CartPageProps) {
	return (
		<main className="grow py-8 md:py-16 pt-24">
			<Cart
				items={items}
				onRemove={onRemove}
				onClose={onClose}
				onCheckout={onCheckout}
			/>
		</main>
	);
}
