import Hero from "../components/Hero";
import MedProducts from "../components/products/MedProducts";
import PropolisProducts from "../components/products/PropolisProducts";
import PolenProducts from "../components/products/PolenProducts";
import MaticeSection from "../components/matica/MaticeSection";

interface HomePageProps {
	onAddToCart: (product: any) => void;
	onOpenCart: () => void;
}

export default function HomePage({ onAddToCart, onOpenCart }: HomePageProps) {
	return (
		<main className="grow pt-20">
			<Hero />

			<section id="med" className="py-8 md:py-16">
				<MedProducts
					onAddToCart={onAddToCart}
					onOpenCart={onOpenCart}
				/>
			</section>

			<section id="propolis" className="py-8 md:py-16">
				<PropolisProducts
					onAddToCart={onAddToCart}
					onOpenCart={onOpenCart}
				/>
			</section>

			<section id="polen" className="py-8 md:py-16">
				<PolenProducts
					onAddToCart={onAddToCart}
					onOpenCart={onOpenCart}
				/>
			</section>

			<section id="matice" className="py-8 md:py-16 bg-white">
				<MaticeSection
					onAddToCart={onAddToCart}
					onOpenCart={onOpenCart}
				/>
			</section>
		</main>
	);
}
