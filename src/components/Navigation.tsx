import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CartButton } from "./navigation/CartButton";
import { MobileMenu } from "./navigation/MobileMenu";
import { NavLinks, type NavLinkItem } from "./navigation/NavLinks";
import { NavLogo } from "./navigation/NavLogo";

interface NavigationProps {
	cartCount: number;
	onCartClick: () => void;
}

export default function Navigation({
	cartCount,
	onCartClick,
}: NavigationProps) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [navCollapsed, setNavCollapsed] = useState(false);
	const navigate = useNavigate();
	const location = useLocation();

	const navLinks: NavLinkItem[] = [
		{ label: "Med", href: "med" },
		{ label: "Propolis", href: "propolis" },
		{ label: "Polen", href: "polen" },
		{ label: "Matice", href: "matice" },
	];

	// Scroll event listener za animaciju
	useEffect(() => {
		let scrollTimeout: any;

		const handleScroll = () => {
			// Kada se skrolujem - kolabira nav
			setNavCollapsed(true);

			// Kada prestane - proširi ga nazad
			clearTimeout(scrollTimeout);
			scrollTimeout = setTimeout(() => {
				setNavCollapsed(false);
			}, 3000);
		};

		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
			clearTimeout(scrollTimeout);
		};
	}, []);

	const handleNavClick = (sectionId: string) => {
		setMobileMenuOpen(false);
		if (location.pathname !== "/") {
			navigate("/");
			setTimeout(() => {
				const element = document.getElementById(sectionId);
				element?.scrollIntoView({ behavior: "smooth" });
			}, 100);
		} else {
			const element = document.getElementById(sectionId);
			element?.scrollIntoView({ behavior: "smooth" });
		}
	};

	const handleLogoClick = () => {
		navigate("/");
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<nav
			className={`fixed top-0 left-0 right-0 z-50 bg-white text-amber-900 shadow-lg border-b-2 border-amber-200 transition-all duration-700 ${
				navCollapsed ? "py-2" : "py-4"
			}`}
			onMouseEnter={() => setNavCollapsed(false)}
		>
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between">
					<NavLogo
						collapsed={navCollapsed}
						onClick={handleLogoClick}
					/>

					<NavLinks
						collapsed={navCollapsed}
						links={navLinks}
						onSelect={handleNavClick}
						className="hidden md:flex gap-8"
					/>

					<div className="flex items-center gap-4">
						<CartButton
							collapsed={navCollapsed}
							cartCount={cartCount}
							onClick={onCartClick}
						/>
						<button
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							className="md:hidden text-2xl text-amber-900"
						>
							☰
						</button>
					</div>
				</div>

				<MobileMenu
					open={mobileMenuOpen}
					links={navLinks}
					onSelect={handleNavClick}
				/>
			</div>
		</nav>
	);
}
