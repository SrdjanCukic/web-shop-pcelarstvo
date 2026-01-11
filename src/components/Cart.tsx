interface CartItem {
	id: string;
	name: string;
	price: number;
	quantity: number;
}

interface CartProps {
	items: CartItem[];
	onRemove: (productId: string) => void;
	onClose: () => void;
	onCheckout: () => void;
}

export default function Cart({
	items,
	onRemove,
	onClose,
	onCheckout,
}: CartProps) {
	const total = items.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0
	);

	return (
		<div className="container mx-auto px-4 py-8 min-h-screen bg-white">
			<div className="bg-gradient-to-br from-white to-amber-50 rounded-lg shadow-lg p-6 border border-amber-200">
				<div className="flex items-center justify-between mb-8">
					<h1 className="text-4xl font-bold text-amber-900">
						Korpa 🛒
					</h1>
					<button
						onClick={onClose}
						className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-bold transition"
					>
						← Nazad
					</button>
				</div>

				{items.length === 0 ? (
					<div className="text-center py-12">
						<p className="text-2xl text-gray-500 mb-6">
							Korpa je prazna
						</p>
						<button
							onClick={onClose}
							className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-bold transition"
						>
							Nastavi kupovinu
						</button>
					</div>
				) : (
					<>
						<div className="space-y-4 mb-8">
							{items.map((item) => (
								<div
									key={item.id}
									className="flex items-center justify-between bg-white p-4 rounded-lg border border-amber-200 shadow-sm hover:shadow-md transition"
								>
									<div className="flex-grow">
										<p className="font-semibold text-lg text-amber-900">
											{item.name}
										</p>
										<div className="flex items-center gap-4 mt-2">
											<span className="text-amber-600 font-bold text-xl">
												{item.price}din ×{" "}
												{item.quantity}
											</span>
											<span className="text-gray-600 text-sm">
												(Ukupno:{" "}
												{item.price * item.quantity}din)
											</span>
										</div>
									</div>
									<button
										onClick={() => onRemove(item.id)}
										className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold transition"
									>
										Ukloniti
									</button>
								</div>
							))}
						</div>

						<div className="bg-gradient-to-r from-white to-amber-50 border-2 border-amber-600 rounded-lg p-6 mb-8 shadow-lg">
							<div className="flex items-center justify-between">
								<span className="text-2xl font-bold text-amber-900">
									Ukupno:
								</span>
								<span className="text-4xl font-bold text-amber-600">
									{total}din
								</span>
							</div>
						</div>

						<div className="space-y-3 flex flex-col md:flex-row gap-3 md:justify-center">
							<button
								onClick={onClose}
								className="inline-flex items-center justify-center h-12 px-6 md:px-8 w-56 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition text-lg"
							>
								Nastavi kupovinu
							</button>
							<button
								onClick={onCheckout}
								className="inline-flex items-center justify-center h-12 px-6 md:px-8 w-56 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition text-lg"
							>
								Poručiti
							</button>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
