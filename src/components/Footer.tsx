export default function Footer() {
	return (
		<footer className="bg-amber-900 text-white py-8 mt-auto">
			<div className="container mx-auto px-4 text-center">
				<p>
					&copy; {new Date().getFullYear()} Pčelarstvo Jeremić. Sva
					prava su zaštićena.
				</p>
			</div>
		</footer>
	);
}
