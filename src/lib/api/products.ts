import { api } from './client';
import type { Product } from '$lib/types/product';

export async function getProducts(): Promise<Product[]> {
	return api.get<Product[]>('/products');
}

export async function getProduct(slug: string): Promise<Product> {
	return api.get<Product>(`/products/${slug}`);
}
