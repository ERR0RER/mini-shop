import { useEffect, useState } from "react"
import { productService } from "../api"
import type {Product, ProductCreateDTO } from "../types"

export const useProducts = () => {

	const [products, setProducts] = useState<Product[]>([]);

	const loadProduct = async () => {
		const response = await productService.getAllProducts();
		setProducts(response.data);
	}

	useEffect(() => { loadProduct(); }, []);

	const deleteProduct = async (id: number) => {
		const isConfirmed = confirm("Удалить ?");

		if (isConfirmed) {
			await productService.deleteProduct(id);
			loadProduct();
		}
	}

	const updateProduct = async (id: number, updatedData: ProductCreateDTO) => {
		await productService.updateProduct(id, updatedData);
		loadProduct();
	};

	return { products, deleteProduct, loadProduct, updateProduct }
}