<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import CartItem from './CartItem.svelte';

	let items = $derived($cart.items);
	let subtotal = $derived(items.reduce((sum, i) => sum + i.harga * i.qty, 0));
</script>

<!-- Backdrop -->
<div
	class="drawer-backdrop {!$cart.isOpen ? 'closed' : ''}"
	onclick={() => cart.close()}
></div>

<!-- Drawer -->
<div class="side-drawer {!$cart.isOpen ? 'closed' : ''}">
	<div class="flex flex-col h-full">
		<!-- Header -->
		<div class="flex items-center justify-between p-4 border-b border-boutique-100">
			<h2 class="text-lg font-display font-semibold text-boutique-900">Keranjang Belanja</h2>
			<button onclick={() => cart.close()} class="text-boutique-400 hover:text-boutique-900 transition-colors">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
					<path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
				</svg>
			</button>
		</div>

		<!-- Items -->
		<div class="flex-1 overflow-y-auto px-4">
			{#if items.length === 0}
				<div class="flex flex-col items-center justify-center h-full text-boutique-400">
					<svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
						<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
					</svg>
					<p class="text-sm">Keranjang kosong</p>
				</div>
			{:else}
				{#each items as item (item.variantId)}
					<CartItem {item} />
				{/each}
			{/if}
		</div>

		<!-- Footer -->
		{#if items.length > 0}
			<div class="border-t border-boutique-100 p-4 space-y-3">
				<div class="flex justify-between text-sm">
					<span class="text-boutique-600">Subtotal</span>
					<span class="font-semibold text-boutique-900">Rp {subtotal.toLocaleString('id-ID')}</span>
				</div>
				<a href="/checkout"
					onclick={() => cart.close()}
					class="block w-full text-center bg-boutique-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-boutique-800 transition-colors"
				>
					Checkout
				</a>
			</div>
		{/if}
	</div>
</div>
