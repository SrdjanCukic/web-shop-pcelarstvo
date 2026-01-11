import { useState } from "react";

interface Product {
	id: string;
	name: string;
	description: string;
	price: number;
	image: string;
}

interface ProductCardProps {
	product: Product;
	onOpenModal: (product: Product) => void;
}

interface ProductModalProps {
	product: Product | null;
	isOpen: boolean;
	onClose: () => void;
	onConfirm: (product: Product, quantity: number) => void;
}

interface SuccessNotificationProps {
	isOpen: boolean;
	quantity: number;
	price: number;
	onContinue: () => void;
	onGoToCart: () => void;
}

function ProductModal({
	product,
	isOpen,
	onClose,
	onConfirm,
}: ProductModalProps) {
	const [quantity, setQuantity] = useState(1);

	if (!isOpen || !product) return null;

	const handleConfirm = () => {
		onConfirm(product, quantity);
		setQuantity(1);
		onClose();
	};

	return (
		<>
			{isOpen && (
				<div className="fixed inset-0 z-40" onClick={onClose}>
					<div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
				</div>
			)}
			<div
				className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
					isOpen
						? "opacity-100 scale-100"
						: "opacity-0 scale-95 pointer-events-none"
				}`}
			>
				<div className="bg-white rounded-lg shadow-2xl max-w-sm w-full overflow-hidden border border-amber-200">
					<div className="bg-amber-900 text-white p-6 rounded-t-lg">
						<h2 className="text-2xl font-bold">{product.name}</h2>
					</div>

					<div className="p-6 space-y-4">
						<div>
							<p className="text-gray-600 text-sm">Opis:</p>
							<p className="text-sm text-gray-700">
								{product.description}
							</p>
						</div>

						<div>
							<p className="text-gray-600 text-sm">
								Cena po komadu:
							</p>
							<p className="text-2xl font-bold text-amber-600">
								{product.price}din
							</p>
						</div>

						<div className="space-y-2">
							<label className="block text-sm font-semibold text-amber-900">
								Koliko komada trebaš?
							</label>
							<div className="flex items-center gap-4">
								<button
									onClick={() =>
										setQuantity(Math.max(1, quantity - 1))
									}
									className="bg-amber-200 hover:bg-amber-300 px-4 py-2 rounded-lg font-bold transition"
								>
									−
								</button>
								<input
									type="number"
									min="1"
									max="20"
									value={quantity}
									onChange={(e) =>
										setQuantity(
											Math.min(
												20,
												Math.max(
													1,
													parseInt(e.target.value) ||
														1
												)
											)
										)
									}
									className="flex-1 px-3 py-2 border border-amber-300 rounded-lg text-center text-lg font-bold focus:outline-none focus:ring-2 focus:ring-amber-600"
								/>
								<button
									onClick={() =>
										setQuantity(Math.min(20, quantity + 1))
									}
									className="bg-amber-200 hover:bg-amber-300 px-4 py-2 rounded-lg font-bold transition"
								>
									+
								</button>
							</div>
						</div>

						<div className="bg-white p-3 rounded-lg border border-amber-200">
							<p className="text-sm text-gray-600">Ukupno:</p>
							<p className="text-3xl font-bold text-amber-600">
								{product.price * quantity}din
							</p>
						</div>
					</div>

					<div className="flex gap-3 p-6 border-t">
						<button
							onClick={onClose}
							className="flex-1 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded-lg transition"
						>
							Otkaži
						</button>
						<button
							onClick={handleConfirm}
							className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition"
						>
							Dodaj u korpu
						</button>
					</div>
				</div>
			</div>
		</>
	);
}

function SuccessNotification({
	isOpen,
	quantity,
	price,
	onContinue,
	onGoToCart,
}: SuccessNotificationProps) {
	if (!isOpen) return null;

	return (
		<>
			{isOpen && (
				<div className="fixed inset-0 z-40" onClick={onContinue}>
					<div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
				</div>
			)}
			<div
				className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-300 opacity-100 scale-100`}
			>
				<div className="bg-white rounded-lg shadow-2xl max-w-sm w-full overflow-hidden p-6 border border-amber-200">
					<div className="text-center space-y-4">
						<div className="flex justify-center">
							<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<span className="text-4xl">✓</span>
							</div>
						</div>

						<h2 className="text-2xl font-bold text-gray-800">
							Proizvod je dodat u korpu
						</h2>

						<div className="bg-white p-4 rounded-lg border border-amber-200">
							<p className="text-gray-600">
								{quantity} komada × {price}din
							</p>
							<p className="text-2xl font-bold text-amber-600">
								{price * quantity}din
							</p>
						</div>

						<div className="flex gap-3">
							<button
								onClick={onContinue}
								className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition shadow"
							>
								Nastavi kupovinu
							</button>
							<button
								onClick={onGoToCart}
								className="flex-1 px-4 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition"
							>
								Idi u korpu
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

function ProductCard({ product, onOpenModal }: ProductCardProps) {
	return (
		<div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer">
			<div className="bg-amber-200 h-40 flex items-center justify-center text-5xl">
				{product.image}
			</div>
			<div className="p-4">
				<h3 className="text-lg font-bold text-amber-900 mb-2">
					{product.name}
				</h3>
				<p className="text-sm text-gray-600 mb-3">
					{product.description}
				</p>
				<div className="flex items-center justify-between">
					<span className="text-2xl font-bold text-amber-600">
						{product.price}din
					</span>
					<button
						onClick={() => onOpenModal(product)}
						className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition"
					>
						Kupi
					</button>
				</div>
			</div>
		</div>
	);
}

interface MedProductsProps {
	onAddToCart: (product: Product) => void;
	onOpenCart: () => void;
}

export default function MedProducts({
	onAddToCart,
	onOpenCart,
}: MedProductsProps) {
	const [selectedProduct, setSelectedProduct] = useState<Product | null>(
		null
	);
	const [modalOpen, setModalOpen] = useState(false);
	const [successOpen, setSuccessOpen] = useState(false);
	const [lastOrderQuantity, setLastOrderQuantity] = useState(0);
	const [lastOrderPrice, setLastOrderPrice] = useState(0);

	const medProducts: Product[] = [
		{
			id: "med-1kg-bagrem",
			name: "Med od bagram 1kg",
			description: "Svetao med od bagram sa divnim ароматom",
			price: 1500,
			image: "🍯",
		},
		{
			id: "med-500g-bagrem",
			name: "Med od bagram 500g",
			description: "Svetao med od bagram sa divnim ароматom",
			price: 800,
			image: "🍯",
		},
		{
			id: "med-1kg-lipa",
			name: "Med od lipe 1kg",
			description: "Svetliji med sa svežim ароматom lipe",
			price: 1600,
			image: "🍯",
		},
		{
			id: "med-500g-lipa",
			name: "Med od lipe 500g",
			description: "Svetliji med sa svežim ароматom lipe",
			price: 850,
			image: "🍯",
		},
		{
			id: "med-1kg-livade",
			name: "Med od livade 1kg",
			description:
				"Bogat po ukusu, proizvod polinizacije u sezoni livade",
			price: 1400,
			image: "🍯",
		},
		{
			id: "med-500g-livade",
			name: "Med od livade 500g",
			description:
				"Bogat po ukusu, proizvod polinizacije u sezoni livade",
			price: 750,
			image: "🍯",
		},
		{
			id: "med-1kg-suncokret",
			name: "Med od suncokreta 1kg",
			description: "Svetliji med sa blagim ukusom suncokreta",
			price: 1500,
			image: "🍯",
		},
		{
			id: "med-500g-suncokret",
			name: "Med od suncokreta 500g",
			description: "Svetliji med sa blagim ukusom suncokreta",
			price: 800,
			image: "🍯",
		},
	];

	const handleOpenModal = (product: Product) => {
		setSelectedProduct(product);
		setModalOpen(true);
	};

	const handleConfirmOrder = (product: Product, quantity: number) => {
		for (let i = 0; i < quantity; i++) {
			onAddToCart(product);
		}
		setModalOpen(false);
		setLastOrderQuantity(quantity);
		setLastOrderPrice(product.price);
		setSuccessOpen(true);
	};

	const handleContinueShopping = () => {
		setSuccessOpen(false);
		setSelectedProduct(null);
	};

	const handleGoToCart = () => {
		setSuccessOpen(false);
		setSelectedProduct(null);
		onOpenCart();
	};

	return (
		<div className="container mx-auto px-4 py-8 bg-white rounded-lg">
			<ProductModal
				product={selectedProduct}
				isOpen={modalOpen}
				onClose={() => {
					setModalOpen(false);
					setSelectedProduct(null);
				}}
				onConfirm={handleConfirmOrder}
			/>

			<SuccessNotification
				isOpen={successOpen}
				quantity={lastOrderQuantity}
				price={lastOrderPrice}
				onContinue={handleContinueShopping}
				onGoToCart={handleGoToCart}
			/>

			<h2 className="text-4xl font-bold text-amber-900 mb-8">🍯 Med</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{medProducts.map((product) => (
					<ProductCard
						key={product.id}
						product={product}
						onOpenModal={handleOpenModal}
					/>
				))}
			</div>
		</div>
	);
}
