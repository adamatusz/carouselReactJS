import React from "react";
import ProductCarousel from "./components/ProductCarousel";
import products from "./data/products.json";
import {prepareProducts}  from "./utils/prepareProducts";

function App() {
	// const updatedProducts = prepareProducts(products);
	return (
			<div className='bg-gray-950 min-h-screen'>
				<ProductCarousel products={prepareProducts(products)} />
			</div>
	);
}

export default App;
