<script lang="ts">
	import { cart } from '$lib/stores/cart';

	let itemCount = $derived($cart.items.reduce((sum, i) => sum + i.qty, 0));
</script>

<button onclick={() => cart.toggleOpen()} class="relative p-2" aria-label="Keranjang">
	<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
		<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
	</svg>
	{#if itemCount > 0}
		<span class="absolute -top-1 -right-1 bg-boutique-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
			{itemCount > 99 ? '99+' : itemCount}
		</span>
	{/if}
</button>
