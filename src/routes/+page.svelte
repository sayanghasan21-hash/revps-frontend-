<script lang="ts">
	import ProductGrid from '$lib/components/product/ProductGrid.svelte';
	import Skeleton from '$lib/components/ui/Skeleton.svelte';
	import { getProducts } from '$lib/api/products';
	import type { Product } from '$lib/types/product';

	let products: Product[] = $state([]);
	let loading = $state(true);
	let error = $state<string | null>(null);

	$effect(() => {
		getProducts()
			.then((data) => { products = data; loading = false; })
			.catch((e) => { error = e.message; loading = false; });
	});
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
	<div class="mb-8">
		<h1 class="text-3xl sm:text-4xl font-display font-bold text-boutique-900">Koleksi Terbaru</h1>
		<p class="text-boutique-500 mt-2">Temukan gaya eksklusif Anda</p>
	</div>

	{#if loading}
		<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
			{#each Array(8) as _}
				<div>
					<Skeleton class="aspect-[3/4] rounded-2xl mb-3" />
					<Skeleton class="h-4 w-3/4 rounded mb-1" />
					<Skeleton class="h-4 w-1/2 rounded" />
				</div>
			{/each}
		</div>
	{:else if error}
		<div class="text-center py-16">
			<p class="text-boutique-500 mb-4">{error}</p>
			<button onclick={() => window.location.reload()} class="text-sm text-boutique-900 underline hover:no-underline">
				Coba lagi
			</button>
		</div>
	{:else if products.length === 0}
		<div class="text-center py-16">
			<p class="text-boutique-400 text-lg">Belum ada produk</p>
		</div>
	{:else}
		<ProductGrid {products} />
	{/if}
</div>
