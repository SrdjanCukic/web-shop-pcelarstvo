interface CartButtonProps {
	collapsed: boolean;
	cartCount: number;
	onClick: () => void;
}

export function CartButton({ collapsed, cartCount, onClick }: CartButtonProps) {
	return (
		<button onClick={onClick} className="relative group">
			<div
				className={`relative inline-flex items-center justify-center bg-linear-to-br from-amber-500 to-amber-700 rounded-lg shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 ring-2 ring-amber-200 ${
					collapsed ? "w-10 h-10" : "w-12 h-12"
				}`}
			>
				<svg
					className={`text-white ${
						collapsed ? "w-5 h-5" : "w-6 h-6"
					}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<circle cx="9" cy="21" r="1" fill="white" />
					<circle cx="20" cy="21" r="1" fill="white" />
					<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
				</svg>

				{cartCount > 0 && (
					<div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg border border-white">
						{cartCount}
					</div>
				)}
			</div>
		</button>
	);
}
