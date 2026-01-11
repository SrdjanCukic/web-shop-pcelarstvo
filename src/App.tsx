import {
	BrowserRouter as Router,
	Routes,
	Route,
	useNavigate,
} from "react-router-dom";
import { useCart } from "./hooks/useCart";
import Layout from "./components/Layout";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";

function AppContent() {
	const { cart, addToCart, removeFromCart, cartCount } = useCart();
	const navigate = useNavigate();

	return (
		<Layout>
			<Navigation
				cartCount={cartCount}
				onCartClick={() => navigate("/cart")}
			/>

			<Routes>
				<Route
					path="/"
					element={
						<HomePage
							onAddToCart={addToCart}
							onOpenCart={() => navigate("/cart")}
						/>
					}
				/>
				<Route
					path="/cart"
					element={
						<CartPage
							items={cart}
							onRemove={removeFromCart}
							onClose={() => navigate("/")}
							onCheckout={() => navigate("/checkout")}
						/>
					}
				/>
				<Route
					path="/checkout"
					element={
						<CheckoutPage
							items={cart}
							onBack={() => navigate("/cart")}
							onOrderPlaced={() => navigate("/")}
						/>
					}
				/>
			</Routes>

			<Footer />
		</Layout>
	);
}

export default function App() {
	return (
		<Router>
			<AppContent />
		</Router>
	);
}
