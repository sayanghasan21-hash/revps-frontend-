<script lang="ts">
	import type { Product } from '$lib/types/product';
	import ProductCard from './ProductCard.svelte';

	let { products }: { products: Product[] } = $props();
</script>

<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
	{#each products as product (product.id)}
		<ProductCard {product} />
	{/each}
</div>
