import type { NavLinkItem } from "./NavLinks";

interface MobileMenuProps {
	open: boolean;
	links: NavLinkItem[];
	onSelect: (sectionId: string) => void;
}

export function MobileMenu({ open, links, onSelect }: MobileMenuProps) {
	if (!open) return null;

	return (
		<div className="md:hidden mt-4 space-y-2 pb-4 border-t border-amber-200 pt-4">
			{links.map((link) => (
				<button
					key={link.href}
					onClick={() => onSelect(link.href)}
					className="block w-full text-left py-2 hover:text-amber-600 transition"
				>
					{link.label}
				</button>
			))}
		</div>
	);
}
