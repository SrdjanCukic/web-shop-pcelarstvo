export interface NavLinkItem {
	label: string;
	href: string;
}

interface NavLinksProps {
	collapsed: boolean;
	links: NavLinkItem[];
	onSelect: (sectionId: string) => void;
	className?: string;
}

export function NavLinks({
	collapsed,
	links,
	onSelect,
	className,
}: NavLinksProps) {
	return (
		<div
			className={`${className ?? ""} ${
				collapsed ? "text-sm" : "text-base"
			}`.trim()}
		>
			{links.map((link) => (
				<button
					key={link.href}
					onClick={() => onSelect(link.href)}
					className="hover:text-amber-600 transition font-medium"
				>
					{link.label}
				</button>
			))}
		</div>
	);
}
