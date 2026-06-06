<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import type { CartItem as CartItemType } from '$lib/types/cart';

	let { item }: { item: CartItemType } = $props();
</script>

<div class="flex gap-3 py-3 border-b border-boutique-100">
	<img src={item.imageUrl} alt={item.nama} class="w-16 h-20 object-cover rounded-lg" />
	<div class="flex-1 min-w-0">
		<h4 class="text-sm font-medium text-boutique-900 truncate">{item.nama}</h4>
		<p class="text-xs text-boutique-500 mt-0.5">Ukuran: {item.ukuran}</p>
		<p class="text-sm font-semibold text-boutique-900 mt-1">Rp {item.harga.toLocaleString('id-ID')}</p>
	</div>
	<div class="flex flex-col items-end justify-between">
		<button onclick={() => cart.removeItem(item.variantId)} class="text-boutique-400 hover:text-red-500 transition-colors">
			<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
				<path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
			</svg>
		</button>
		<div class="flex items-center gap-2 mt-2">
			<button onclick={() => item.qty > 1 && cart.updateQty(item.variantId, item.qty - 1)} class="text-boutique-500 hover:text-boutique-900 w-6 h-6 rounded border border-boutique-200 flex items-center justify-center text-sm">-</button>
			<span class="text-sm font-medium w-5 text-center">{item.qty}</span>
			<button onclick={() => cart.updateQty(item.variantId, item.qty + 1)} class="text-boutique-500 hover:text-boutique-900 w-6 h-6 rounded border border-boutique-200 flex items-center justify-center text-sm">+</button>
		</div>
	</div>
</div>
