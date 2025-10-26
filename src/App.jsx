import "./App.css";
import HeroSection from "./heroSection";
import Nav from "./navBar";
import Products from "./productShowcase";
export default function App() {
	return (
		<main>
			<Nav/>
			<div className="flex justify-between h-full">
				<HeroSection/>
				<Products/>
			</div>
		</main>
	);
}
