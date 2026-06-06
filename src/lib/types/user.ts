export interface User {
	id: string;
	nama: string;
	email: string;
	role: 'admin' | 'customer';
}

export interface Address {
	id: string;
	userId: string;
	namaPenerima: string;
	kecamatan: string;
	alamatLengkap: string;
}
