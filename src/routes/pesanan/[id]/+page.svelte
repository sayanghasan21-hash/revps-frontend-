<script lang="ts">
	import { getOrder } from '$lib/api/orders';
	import type { Order } from '$lib/types/order';

	let { params } = $props();
	let orderId = $derived(params.id);

	let order: Order | null = $state(null);
	let loading = $state(true);

	$effect(() => {
		getOrder(orderId)
			.then((data) => { order = data; loading = false; })
			.catch(() => { loading = false; });
	});

	let statusBadge = (status: 'Pending' | 'Sukses' | 'Gagal') => {
		if (status === 'Sukses') return 'bg-green-100 text-green-800';
		if (status === 'Gagal') return 'bg-red-100 text-red-800';
		return 'bg-yellow-100 text-yellow-800';
	};
</script>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
	{#if loading}
		<div class="text-center">
			<p class="text-boutique-500">Memuat pesanan...</p>
		</div>
	{:else if !order}
		<div class="text-center py-16">
			<p class="text-boutique-400 text-lg">Pesanan tidak ditemukan</p>
			<a href="/" class="inline-block mt-4 text-sm text-boutique-900 underline hover:no-underline">Kembali ke Beranda</a>
		</div>
	{:else}
		<div class="text-center mb-8">
			<div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
					<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
				</svg>
			</div>
			<h1 class="text-2xl font-display font-bold text-boutique-900">Pesanan Berhasil!</h1>
			<p class="text-boutique-500 mt-2">Terima kasih, pesanan Anda sedang diproses.</p>
		</div>

		<div class="bg-white rounded-2xl border border-boutique-100 p-6 space-y-4">
			<div class="flex justify-between items-center">
				<span class="text-sm text-boutique-600">ID Pesanan</span>
				<span class="text-sm font-medium text-boutique-900">#{order.id}</span>
			</div>
			<div class="flex justify-between items-center">
				<span class="text-sm text-boutique-600">Status Pembayaran</span>
				<span class="text-xs font-medium px-2.5 py-1 rounded-full {statusBadge(order.statusPembayaran)}">
					{order.statusPembayaran}
				</span>
			</div>
			<div class="flex justify-between items-center">
				<span class="text-sm text-boutique-600">Status Pesanan</span>
				<span class="text-sm font-medium text-boutique-900">{order.statusPesanan}</span>
			</div>
			<div class="flex justify-between items-center">
				<span class="text-sm text-boutique-600">Total</span>
				<span class="text-lg font-semibold text-boutique-900">Rp {order.totalHarga.toLocaleString('id-ID')}</span>
			</div>
			{#if order.resiPengiriman}
				<div class="flex justify-between items-center">
					<span class="text-sm text-boutique-600">Resi</span>
					<span class="text-sm font-medium text-boutique-900">{order.resiPengiriman}</span>
				</div>
			{/if}
		</div>

		<div class="mt-6 text-center">
			<a href="/" class="inline-block bg-boutique-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-boutique-800 transition-colors">
				Lanjut Belanja
			</a>
		</div>
	{/if}
</div>
