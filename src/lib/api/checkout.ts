import { api } from './client';
import type { ShippingOption } from '$lib/types/order';

export async function getShippingCost(kecamatan: string, weight: number, courier: string) {
	return api.post<{ options: ShippingOption[] }>('/shipping/cost', {
		kecamatan,
		weight,
		courier
	});
}

export async function createCheckout(data: {
	items: { variantId: string; qty: number }[];
	address: { namaPenerima: string; kecamatan: string; alamatLengkap: string };
	shippingMethod: string;
}) {
	return api.post<{ orderId: string; snapToken: string }>('/checkout', data);
}
