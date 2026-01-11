import { useMemo, useState, type FormEvent } from "react";
import type { CartItem } from "../hooks/useCart";

interface CheckoutPageProps {
	items: CartItem[];
	onBack: () => void;
	onOrderPlaced?: () => void;
}

type Fulfillment = "pickup" | "cod";

export default function CheckoutPage({
	items,
	onBack,
	onOrderPlaced,
}: CheckoutPageProps) {
	const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
	const [buyerName, setBuyerName] = useState("");
	const [buyerPhone, setBuyerPhone] = useState("");
	const [address, setAddress] = useState("");
	const [city, setCity] = useState("");

	const total = useMemo(
		() => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
		[items]
	);

	const sellerInfo = {
		name: "Dejan Jeremić",
		address: "Adresa prodavca (unesite tačnu)",
		phone: "Kontakt telefon prodavca",
		notice: "Potrebno je najaviti se pre dolaska po med.",
	};

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Here you could send data to backend; for now just simple feedback
		alert(
			`Porudžbina prosleđena\n\nKupac: ${buyerName}\nTelefon: ${buyerPhone}\nNačin: ${
				fulfillment === "pickup"
					? "Lično preuzimanje"
					: "Plaćanje pouzećem"
			}\n${
				fulfillment === "cod" ? `Adresa: ${address}\nGrad: ${city}` : ""
			}`
		);

		onOrderPlaced?.();
	};

	const pickupSelected = fulfillment === "pickup";
	const codSelected = fulfillment === "cod";

	return (
		<main className="grow pt-24 pb-16 bg-gradient-to-br from-white to-amber-50">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-3xl font-bold text-amber-900">
						Detalji porudžbine
					</h1>
					<button
						onClick={onBack}
						className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-bold transition"
					>
						← Nazad
					</button>
				</div>

				<div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
					<section className="bg-white border border-amber-200 rounded-lg shadow p-6">
						<form className="space-y-6" onSubmit={handleSubmit}>
							<div className="space-y-3">
								<p className="text-sm font-semibold text-amber-800">
									Način preuzimanja (obavezno izabrati jednu
									opciju)
								</p>
								<div className="grid gap-3 md:grid-cols-2">
									<label
										className={`border rounded-lg p-4 flex items-start gap-3 cursor-pointer transition ${
											pickupSelected
												? "border-amber-500 bg-amber-50"
												: "border-amber-200"
										}`}
									>
										<input
											type="radio"
											name="fulfillment"
											value="pickup"
											checked={pickupSelected}
											onChange={() =>
												setFulfillment("pickup")
											}
											className="mt-1"
										/>
										<div>
											<p className="font-semibold text-amber-900">
												Lično preuzimanje
											</p>
											<p className="text-sm text-gray-700">
												Preuzmi direktno od prodavca uz
												prethodnu najavu.
											</p>
										</div>
									</label>

									<label
										className={`border rounded-lg p-4 flex items-start gap-3 cursor-pointer transition ${
											codSelected
												? "border-amber-500 bg-amber-50"
												: "border-amber-200"
										}`}
									>
										<input
											type="radio"
											name="fulfillment"
											value="cod"
											checked={codSelected}
											onChange={() =>
												setFulfillment("cod")
											}
											className="mt-1"
										/>
										<div>
											<p className="font-semibold text-amber-900">
												Plaćanje pouzećem
											</p>
											<p className="text-sm text-gray-700">
												Kurir donosi med na adresu,
												plaćanje prilikom isporuke.
											</p>
										</div>
									</label>
								</div>
							</div>

							<div className="grid gap-4 md:grid-cols-2">
								<div className="md:col-span-2">
									<label className="block text-sm font-semibold text-amber-900 mb-1">
										Ime i prezime kupca *
									</label>
									<input
										type="text"
										value={buyerName}
										onChange={(e) =>
											setBuyerName(e.target.value)
										}
										required
										className="w-full border border-amber-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
									/>
								</div>

								<div className="md:col-span-2">
									<label className="block text-sm font-semibold text-amber-900 mb-1">
										Broj telefona *
									</label>
									<input
										type="tel"
										value={buyerPhone}
										onChange={(e) =>
											setBuyerPhone(e.target.value)
										}
										required
										className="w-full border border-amber-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
									/>
								</div>

								{codSelected && (
									<>
										<div>
											<label className="block text-sm font-semibold text-amber-900 mb-1">
												Adresa *
											</label>
											<input
												type="text"
												value={address}
												onChange={(e) =>
													setAddress(e.target.value)
												}
												required={codSelected}
												className="w-full border border-amber-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
											/>
										</div>
										<div>
											<label className="block text-sm font-semibold text-amber-900 mb-1">
												Grad *
											</label>
											<input
												type="text"
												value={city}
												onChange={(e) =>
													setCity(e.target.value)
												}
												required={codSelected}
												className="w-full border border-amber-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
											/>
										</div>
									</>
								)}
							</div>

							{pickupSelected && (
								<div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
									<p className="font-semibold text-amber-900">
										Podaci prodavca za lično preuzimanje
									</p>
									<ul className="text-sm text-gray-800 space-y-1 mt-2">
										<li>Prodavac: {sellerInfo.name}</li>
										<li>Adresa: {sellerInfo.address}</li>
										<li>Telefon: {sellerInfo.phone}</li>
										<li className="text-amber-700 font-medium">
											{sellerInfo.notice}
										</li>
									</ul>
								</div>
							)}

							<div className="pt-2">
								<button
									type="submit"
									className="inline-flex items-center justify-center h-12 px-8 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition text-lg"
								>
									Potvrdi porudžbinu
								</button>
							</div>
						</form>
					</section>

					<aside className="bg-white border border-amber-200 rounded-lg shadow p-6 space-y-4">
						<h2 className="text-xl font-semibold text-amber-900">
							Sažetak korpe
						</h2>
						{items.length === 0 ? (
							<p className="text-gray-600">Korpa je prazna.</p>
						) : (
							<div className="space-y-3">
								{items.map((item) => (
									<div
										key={item.id}
										className="flex justify-between text-sm text-gray-800"
									>
										<span>
											{item.name} × {item.quantity}
										</span>
										<span className="font-semibold text-amber-800">
											{item.price * item.quantity}din
										</span>
									</div>
								))}
								<div className="border-t border-amber-200 pt-3 flex justify-between text-lg font-bold text-amber-900">
									<span>Ukupno</span>
									<span>{total}din</span>
								</div>
							</div>
						)}
					</aside>
				</div>
			</div>
		</main>
	);
}
