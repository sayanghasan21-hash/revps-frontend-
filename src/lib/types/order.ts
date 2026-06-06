export interface ShippingOption {
	kurir: string;
	layanan: string;
	tarif: number;
	estimasi: string;
}

export interface AddressForm {
	namaPenerima: string;
	kecamatan: string;
	alamatLengkap: string;
}

export interface Order {
	id: string;
	userId: string;
	totalHarga: number;
	ongkosKirim: number;
	kurirPilihan: string;
	resiPengiriman: string | null;
	statusPembayaran: 'Pending' | 'Sukses' | 'Gagal';
	statusPesanan: 'Dikemas' | 'Dikirim' | 'Selesai';
}

export interface OrderItem {
	id: string;
	orderId: string;
	productVariantId: string;
	nama: string;
	ukuran: string;
	harga: number;
	qty: number;
	imageUrl: string;
}
