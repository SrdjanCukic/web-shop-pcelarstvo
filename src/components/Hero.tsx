import logoImage from "../assets/logo.png";

export default function Hero() {
	return (
		<section className=" min-h-screen flex items-center justify-center relative overflow-hidden">
			<div className="container mx-auto px-4 text-center relative z-10">
				{/* Hero Image */}
				<div className="mb-8 flex justify-center">
					<img
						src={logoImage}
						alt="Pčelarstvo"
						className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl hover:scale-105 transition-transform"
					/>
				</div>

				<h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4 drop-shadow-sm">
					Pčelarstvo Jeremić
				</h1>
				<p className="text-lg md:text-xl text-amber-800 mb-8">
					Prirodni proizvodi od pčela - med, propolis i polen direktno
					od pčelara
				</p>
				<div className="flex flex-col md:flex-row gap-4 justify-center">
					<button
						onClick={() => {
							const element = document.getElementById("med");
							element?.scrollIntoView({ behavior: "smooth" });
						}}
						className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition shadow-lg"
					>
						Pogledaj proizvode
					</button>
					<button
						onClick={() => {
							const element = document.getElementById("matice");
							element?.scrollIntoView({ behavior: "smooth" });
						}}
						className="bg-amber-900 hover:bg-amber-950 text-white px-8 py-3 rounded-lg transition shadow-lg"
					>
						Naruči matice
					</button>
				</div>
			</div>
		</section>
	);
}
