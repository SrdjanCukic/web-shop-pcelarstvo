interface NavLogoProps {
	collapsed: boolean;
	onClick: () => void;
}

export function NavLogo({ collapsed, onClick }: NavLogoProps) {
	return (
		<button
			onClick={onClick}
			className={`font-bold hover:text-amber-600 transition hover:scale-105 ${
				collapsed ? "text-lg" : "text-2xl"
			}`}
		>
			🐝 Pčelarstvo Jeremić
		</button>
	);
}
