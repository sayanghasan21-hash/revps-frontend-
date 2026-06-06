<script lang="ts">
	import Chip from '$lib/components/ui/Chip.svelte';
	import type { ProductVariant } from '$lib/types/product';

	let { variants, selected, onselect }: {
		variants: ProductVariant[];
		selected: string | null;
		onselect: (id: string) => void;
	} = $props();
</script>

<div class="flex flex-wrap gap-2">
	{#each variants as variant (variant.id)}
		<Chip
			selected={selected === variant.id}
			disabled={variant.stok === 0}
			onclick={() => variant.stok > 0 && onselect(variant.id)}
		>
			{variant.ukuran}
			{#if variant.stok === 0}
				<span class="ml-1 text-[10px]">(Habis)</span>
			{/if}
		</Chip>
	{/each}
</div>
