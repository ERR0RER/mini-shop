import { useProducts } from "./utils/useProducts";
import { ProductCard, ModalWindowEdit } from "./components";
import { useState } from "react";
import { type Product } from "./types";
import "./App.css"


function App() {
	const { products, deleteProduct, updateProduct } = useProducts();
	const [editingProduct, setEditingProduct] = useState<Product | null>(null);

	return (
		<>

			{editingProduct && (
				<ModalWindowEdit
					product={editingProduct}
					onClose={() => setEditingProduct(null)}
					onSave={(updatedData) => {
						updateProduct(editingProduct.id, updatedData);
						setEditingProduct(null);
					}}
				/>
			)}

			<div className="product-list">
				<h1>Список товаров</h1>
				{products.map(p =>
					<ProductCard
						key={p.id}
						products={p}
						deleteProduct={deleteProduct}
						onEdit={() => setEditingProduct(p)}
					/>
				)}
			</div>
		</>
	);
}
export default App