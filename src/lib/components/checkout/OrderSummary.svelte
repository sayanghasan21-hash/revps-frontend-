<script lang="ts">
	import type { CartItem } from '$lib/types/cart';

	let { items, subtotal, shippingCost = 0 }: {
		items: CartItem[];
		subtotal: number;
		shippingCost?: number;
	} = $props();

	let total = $derived(subtotal + shippingCost);
</script>

<div class="bg-boutique-50 rounded-xl p-4 space-y-3">
	<h3 class="text-sm font-medium text-boutique-700">Ringkasan Belanja</h3>
	{#each items as item (item.variantId)}
		<div class="flex justify-between text-sm">
			<span class="text-boutique-600 truncate mr-2">{item.nama} ({item.ukuran}) x{item.qty}</span>
			<span class="text-boutique-900 font-medium whitespace-nowrap">Rp {(item.harga * item.qty).toLocaleString('id-ID')}</span>
		</div>
	{/each}
	<div class="border-t border-boutique-200 pt-2 flex justify-between text-sm">
		<span class="text-boutique-600">Subtotal</span>
		<span class="text-boutique-900">Rp {subtotal.toLocaleString('id-ID')}</span>
	</div>
	{#if shippingCost > 0}
		<div class="flex justify-between text-sm">
			<span class="text-boutique-600">Ongkos Kirim</span>
			<span class="text-boutique-900">Rp {shippingCost.toLocaleString('id-ID')}</span>
		</div>
	{/if}
	<div class="border-t border-boutique-900 pt-2 flex justify-between">
		<span class="text-base font-semibold text-boutique-900">Total</span>
		<span class="text-base font-semibold text-boutique-900">Rp {total.toLocaleString('id-ID')}</span>
	</div>
</div>
