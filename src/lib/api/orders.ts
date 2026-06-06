import { api } from './client';
import type { Order } from '$lib/types/order';

export async function getOrder(id: string): Promise<Order> {
	return api.get<Order>(`/orders/${id}`);
}
