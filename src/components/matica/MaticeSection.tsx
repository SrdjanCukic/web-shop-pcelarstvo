import { useState } from "react";

interface MaticeProduct {
	id: string;
	name: string;
	date: string;
	price: number;
	available: boolean;
}

interface MaticeSectionProps {
	onAddToCart: (product: MaticeProduct) => void;
	onOpenCart: () => void;
}

interface OrderModalProps {
	matica: MaticeProduct | null;
	isOpen: boolean;
	onClose: () => void;
	onConfirm: (matica: MaticeProduct, quantity: number) => void;
}

interface SuccessNotificationProps {
	isOpen: boolean;
	quantity: number;
	price: number;
	onContinue: () => void;
	onGoToCart: () => void;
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
				<div className="bg-white rounded-lg shadow-2xl max-w-sm w-full overflow-hidden p-6">
					<div className="text-center space-y-4">
						<div className="flex justify-center">
							<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<span className="text-4xl">✓</span>
							</div>
						</div>

						<h2 className="text-2xl font-bold text-gray-800">
							Proizvod je dodat u korpu
						</h2>

						<div className="bg-amber-50 p-4 rounded-lg">
							<p className="text-gray-600">
								{quantity} matice × {price}din
							</p>
							<p className="text-2xl font-bold text-amber-600">
								{price * quantity}din
							</p>
						</div>

						<div className="flex gap-3">
							<button
								onClick={onContinue}
								className="flex-1 px-4 py-3 bg-blue-200 hover:bg-blue-300 text-blue-900 font-bold rounded-lg transition"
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

function OrderModal({ matica, isOpen, onClose, onConfirm }: OrderModalProps) {
	const [quantity, setQuantity] = useState(1);

	if (!isOpen || !matica) return null;

	const handleConfirm = () => {
		onConfirm(matica, quantity);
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
				<div className="bg-white rounded-lg shadow-2xl max-w-sm w-full overflow-hidden">
					<div className="bg-amber-900 text-white p-6 rounded-t-lg">
						<h2 className="text-2xl font-bold">Naruči matice</h2>
					</div>

					<div className="p-6 space-y-4">
						<div>
							<p className="text-gray-600 text-sm">
								Datum dostave:
							</p>
							<p className="text-2xl font-bold text-amber-900">
								{new Date(matica.date).toLocaleDateString(
									"sr-RS"
								)}
							</p>
						</div>

						<div>
							<p className="text-gray-600 text-sm">
								Cena po matici:
							</p>
							<p className="text-2xl font-bold text-amber-600">
								{matica.price}din
							</p>
						</div>

						<div className="space-y-2">
							<label className="block text-sm font-semibold text-amber-900">
								Koliko matica trebaš?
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
									max="10"
									value={quantity}
									onChange={(e) =>
										setQuantity(
											Math.min(
												10,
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
										setQuantity(Math.min(10, quantity + 1))
									}
									className="bg-amber-200 hover:bg-amber-300 px-4 py-2 rounded-lg font-bold transition"
								>
									+
								</button>
							</div>
						</div>

						<div className="bg-amber-50 p-3 rounded-lg">
							<p className="text-sm text-gray-600">Ukupno:</p>
							<p className="text-3xl font-bold text-amber-600">
								{matica.price * quantity}din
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
							Potvrdi narudžbu
						</button>
					</div>
				</div>
			</div>
		</>
	);
}

export default function MaticeSection({
	onAddToCart,
	onOpenCart,
}: MaticeSectionProps) {
	// Simulirani kalendar - ovo bi trebalo da bude umeteno od administratora
	const [availableDates] = useState<MaticeProduct[]>([
		{
			id: "matice-1",
			name: "Matica pčela",
			date: "2025-04-15",
			price: 3000,
			available: true,
		},
		{
			id: "matice-2",
			name: "Matica pčela",
			date: "2025-04-20",
			price: 3000,
			available: true,
		},
		{
			id: "matice-3",
			name: "Matica pčela",
			date: "2025-04-25",
			price: 3000,
			available: true,
		},
		{
			id: "matice-4",
			name: "Matica pčela",
			date: "2025-05-05",
			price: 3000,
			available: true,
		},
		{
			id: "matice-5",
			name: "Matica pčela",
			date: "2025-05-10",
			price: 3000,
			available: false,
		},
	]);

	const [selectedMatica, setSelectedMatica] = useState<MaticeProduct | null>(
		null
	);
	const [modalOpen, setModalOpen] = useState(false);
	const [successOpen, setSuccessOpen] = useState(false);
	const [lastOrderQuantity, setLastOrderQuantity] = useState(0);
	const [lastOrderPrice, setLastOrderPrice] = useState(0);

	const handleOpenModal = (matica: MaticeProduct) => {
		setSelectedMatica(matica);
		setModalOpen(true);
	};

	const handleConfirmOrder = (matica: MaticeProduct, quantity: number) => {
		for (let i = 0; i < quantity; i++) {
			onAddToCart(matica);
		}
		setModalOpen(false);
		setLastOrderQuantity(quantity);
		setLastOrderPrice(matica.price);
		setSuccessOpen(true);
	};

	const handleContinueShopping = () => {
		setSuccessOpen(false);
		setSelectedMatica(null);
	};

	const handleGoToCart = () => {
		setSuccessOpen(false);
		setSelectedMatica(null);
		onOpenCart();
	};

	return (
		<div className="container mx-auto px-4">
			<OrderModal
				matica={selectedMatica}
				isOpen={modalOpen}
				onClose={() => {
					setModalOpen(false);
					setSelectedMatica(null);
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

			<h2 className="text-4xl font-bold text-amber-900 mb-4">
				👑 Matice pčela
			</h2>
			<p className="text-gray-700 mb-8">
				Naruči matice pčela za određene datume. Izaberi datum kad ti je
				potrebna matica.
			</p>

			<OrderModal
				matica={selectedMatica}
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				onConfirm={handleConfirmOrder}
			/>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
				{availableDates.map((matica) => (
					<div
						key={matica.id}
						className={`p-4 rounded-lg border-2 transition ${
							matica.available
								? "border-green-400 bg-green-50"
								: "border-gray-300 bg-gray-100 opacity-50"
						}`}
					>
						<div className="text-2xl mb-2">👑</div>
						<p className="font-bold text-amber-900 mb-2">
							{new Date(matica.date).toLocaleDateString("sr-RS")}
						</p>
						<p className="text-2xl font-bold text-amber-600 mb-3">
							{matica.price}din
						</p>

						<button
							onClick={() => handleOpenModal(matica)}
							disabled={!matica.available}
							className={`w-full py-2 rounded-lg transition ${
								matica.available
									? "bg-amber-600 hover:bg-amber-700 text-white cursor-pointer"
									: "bg-gray-300 text-gray-500 cursor-not-allowed"
							}`}
						>
							{matica.available ? "Naruči" : "Nedostupno"}
						</button>
					</div>
				))}
			</div>

			<div className="mt-12 bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
				<h3 className="text-xl font-bold text-blue-900 mb-2">
					Napomena
				</h3>
				<p className="text-blue-800">
					Matice se dostavljaju na označene datume. Administrator može
					da menja dostupne datume u kalendaru.
				</p>
			</div>
		</div>
	);
}
