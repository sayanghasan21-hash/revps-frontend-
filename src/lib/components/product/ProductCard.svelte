<script lang="ts">
	import type { Product } from '$lib/types/product';

	let { product }: { product: Product } = $props();
</script>

<a href="/produk/{product.slug}" class="group block">
	<div class="aspect-[3/4] bg-boutique-100 rounded-2xl overflow-hidden mb-3">
		<img
			src={product.imageUrl}
			alt={product.nama}
			class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
			loading="lazy"
		/>
	</div>
	<h3 class="text-sm font-medium text-boutique-900 group-hover:text-boutique-600 transition-colors">{product.nama}</h3>
	<p class="text-sm font-semibold text-boutique-900 mt-0.5">Rp {product.harga.toLocaleString('id-ID')}</p>
</a>
