export interface CartItem {
	productId: string;
	variantId: string;
	nama: string;
	ukuran: string;
	harga: number;
	imageUrl: string;
	qty: number;
}

export interface CartState {
	items: CartItem[];
	isOpen: boolean;
}
