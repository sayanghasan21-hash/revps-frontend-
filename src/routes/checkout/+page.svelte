<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import { toast } from '$lib/stores/toast';
	import AddressForm from '$lib/components/checkout/AddressForm.svelte';
	import ShippingSelector from '$lib/components/checkout/ShippingSelector.svelte';
	import OrderSummary from '$lib/components/checkout/OrderSummary.svelte';
	import { getShippingCost, createCheckout } from '$lib/api/checkout';
	import type { ShippingOption } from '$lib/types/order';
	import { goto } from '$app/navigation';

	let cartItems = $derived($cart.items);
	let subtotal = $derived(cartItems.reduce((s, i) => s + i.harga * i.qty, 0));

	// Redirect if cart empty
	$effect(() => {
		if (cartItems.length === 0) {
			goto('/');
		}
	});

	// Dummy kecamatan data — backend will serve this from /api/locations
	let kecamatans = ['Cipete', 'Kemang', 'Pondok Indah', 'Kebayoran Baru', 'Senayan'];

	let selectedKecamatan = $state('');
	let shippingOptions: ShippingOption[] = $state([]);
	let selectedShipping = $state<string | null>(null);
	let shippingCost = $derived(0);
	let loadingShipping = $state(false);
	let loadingCheckout = $state(false);

	let selectedShippingCost = $derived(
		shippingOptions.find((o) => `${o.kurir}-${o.layanan}` === selectedShipping)?.tarif ?? 0
	);

	async function handleAddressSelect(kec: string) {
		selectedKecamatan = kec;
		selectedShipping = null;
		loadingShipping = true;
		try {
			const res = await getShippingCost(kec, 1000, 'all');
			shippingOptions = res.options;
		} catch {
			// Fallback dummy data
			shippingOptions = [
				{ kurir: 'JNE', layanan: 'Reguler', tarif: 15000, estimasi: '2-3 hari' },
				{ kurir: 'SiCepat', layanan: 'Kilat', tarif: 25000, estimasi: '1 hari' },
				{ kurir: 'J&T', layanan: 'EZ', tarif: 18000, estimasi: '2 hari' }
			];
		} finally {
			loadingShipping = false;
		}
	}

	async function handleBayar() {
		if (!selectedShipping) return;
		loadingCheckout = true;
		try {
			const res = await createCheckout({
				items: cartItems.map((i) => ({ variantId: i.variantId, qty: i.qty })),
				address: { namaPenerima: 'Customer', kecamatan: selectedKecamatan, alamatLengkap: '' },
				shippingMethod: selectedShipping
			});
			cart.clearCart();
			goto(`/pesanan/${res.orderId}`);
		} catch {
			toast.show('Gagal memproses pembayaran. Coba lagi.', 'error');
		} finally {
			loadingCheckout = false;
		}
	}
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
	<h1 class="text-2xl sm:text-3xl font-display font-bold text-boutique-900 mb-8">Checkout</h1>

	<div class="grid lg:grid-cols-3 gap-8">
		<div class="lg:col-span-2 space-y-8">
			<!-- Step 1: Address -->
			<div>
				<h2 class="text-lg font-semibold text-boutique-900 mb-4">1. Alamat Pengiriman</h2>
				<AddressForm {kecamatans} selected={selectedKecamatan} onselect={handleAddressSelect} />
			</div>

			<!-- Step 2: Shipping -->
			{#if selectedKecamatan}
				<div>
					<h2 class="text-lg font-semibold text-boutique-900 mb-4">2. Pilih Pengiriman</h2>
					{#if loadingShipping}
						<p class="text-sm text-boutique-400">Mengambil tarif pengiriman...</p>
					{:else}
						<ShippingSelector options={shippingOptions} selected={selectedShipping} onselect={(s) => selectedShipping = s} />
					{/if}
				</div>
			{/if}

			<!-- Step 3: Payment -->
			{#if selectedShipping}
				<div>
					<h2 class="text-lg font-semibold text-boutique-900 mb-4">3. Pembayaran</h2>
					<button
						class="w-full bg-boutique-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-boutique-800 transition-colors disabled:opacity-40"
						disabled={loadingCheckout}
						onclick={handleBayar}
					>
						{loadingCheckout ? 'Memproses...' : 'Bayar'}
					</button>
				</div>
			{/if}
		</div>

		<!-- Sidebar: Order Summary -->
		<div>
			<div class="sticky top-24">
				<OrderSummary items={cartItems} {subtotal} shippingCost={selectedShippingCost} />
			</div>
		</div>
	</div>
</div>
