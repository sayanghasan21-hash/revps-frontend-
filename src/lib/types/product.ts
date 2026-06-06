export interface ProductVariant {
	id: string;
	ukuran: 'S' | 'M' | 'L' | 'XL';
	stok: number;
}

export interface Product {
	id: string;
	slug: string;
	nama: string;
	kategori: string;
	bahan: string;
	harga: number;
	deskripsi: string;
	imageUrl: string;
	variants: ProductVariant[];
}
