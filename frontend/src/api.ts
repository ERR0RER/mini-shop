import { type Product, type ProductCreateDTO } from "./types";
import axios, {type AxiosInstance, type AxiosResponse} from "axios";

const api: AxiosInstance = axios.create({
	baseURL: "http://localhost:8080/api/products",
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

export const productService = {
	getAllProducts: (): Promise<AxiosResponse<Product[]>> => api.get(''),

	createProduct: (data: ProductCreateDTO): Promise<AxiosResponse<ProductCreateDTO>> => api.post('', data),

	deleteProduct: (id: number) : Promise<AxiosResponse<void>> => api.delete(`${id}`),

	findProductById: (id: number) : Promise<AxiosResponse<Product>> => api.get(`${id}`),

	updateProduct: (id:number, data: ProductCreateDTO) : Promise<AxiosResponse<Product>> =>api.put(`${id}`, data)
}

export default api;