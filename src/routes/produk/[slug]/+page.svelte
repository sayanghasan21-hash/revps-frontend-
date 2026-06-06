<script lang="ts">
	import { getProduct } from '$lib/api/products';
	import VariantSelector from '$lib/components/product/VariantSelector.svelte';
	import Chip from '$lib/components/ui/Chip.svelte';
	import Skeleton from '$lib/components/ui/Skeleton.svelte';
	import { cart } from '$lib/stores/cart';
	import type { Product } from '$lib/types/product';

	let { params } = $props();
	let slug = $derived(params.slug);

	let product: Product | null = $state(null);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let selectedVariant = $state<string | null>(null);

	$effect(() => {
		getProduct(slug)
			.then((data) => { product = data; loading = false; })
			.catch((e) => { error = e.message; loading = false; });
	});

	let selectedVariantData = $derived(
		product?.variants.find((v) => v.id === selectedVariant)
	);

	function addToCart() {
		if (!product || !selectedVariantData) return;
		cart.addItem({
			productId: product.id,
			variantId: selectedVariantData.id,
			nama: product.nama,
			ukuran: selectedVariantData.ukuran,
			harga: product.harga,
			imageUrl: product.imageUrl,
			qty: 1
		});
	}
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
	{#if loading}
		<div class="grid md:grid-cols-2 gap-8">
			<Skeleton class="aspect-[3/4] rounded-2xl" />
			<div class="space-y-4">
				<Skeleton class="h-8 w-3/4 rounded" />
				<Skeleton class="h-6 w-1/3 rounded" />
				<Skeleton class="h-20 w-full rounded" />
				<Skeleton class="h-10 w-24 rounded-full" />
				<Skeleton class="h-12 w-full rounded-lg" />
			</div>
		</div>
	{:else if error}
		<div class="text-center py-16">
			<p class="text-boutique-500 mb-4">{error}</p>
			<a href="/" class="text-sm text-boutique-900 underline hover:no-underline">Kembali</a>
		</div>
	{:else if product}
		<div class="grid md:grid-cols-2 gap-8 lg:gap-12">
			<!-- Image -->
			<div class="aspect-[3/4] bg-boutique-100 rounded-2xl overflow-hidden">
				<img src={product.imageUrl} alt={product.nama} class="w-full h-full object-cover" />
			</div>

			<!-- Details -->
			<div class="flex flex-col">
				<p class="text-sm text-boutique-500 uppercase tracking-wider mb-1">{product.kategori}</p>
				<h1 class="text-2xl sm:text-3xl font-display font-bold text-boutique-900">{product.nama}</h1>
				<p class="text-2xl font-semibold text-boutique-900 mt-3">Rp {product.harga.toLocaleString('id-ID')}</p>

				<div class="mt-6 space-y-2">
					<h3 class="text-sm font-medium text-boutique-700">Bahan</h3>
					<p class="text-sm text-boutique-600">{product.bahan}</p>
				</div>

				<div class="mt-4 space-y-2">
					<h3 class="text-sm font-medium text-boutique-700">Deskripsi</h3>
					<p class="text-sm text-boutique-600 leading-relaxed">{product.deskripsi}</p>
				</div>

				<div class="mt-6 space-y-3">
					<h3 class="text-sm font-medium text-boutique-700">Ukuran</h3>
					<VariantSelector
						variants={product.variants}
						selected={selectedVariant}
						onselect={(id) => selectedVariant = id}
					/>
				</div>

				<button
					class="mt-8 w-full bg-boutique-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-boutique-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
					disabled={!selectedVariant}
					onclick={addToCart}
				>
					{selectedVariant ? 'Tambah ke Keranjang' : 'Pilih Ukuran'}
				</button>
			</div>
		</div>
	{/if}
</div>
