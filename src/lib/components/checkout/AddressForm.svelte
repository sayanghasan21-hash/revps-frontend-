<script lang="ts">
	import Chip from '$lib/components/ui/Chip.svelte';

	let { kecamatans, selected, onselect }: {
		kecamatans: string[];
		selected: string;
		onselect: (k: string) => void;
	} = $props();
</script>

<div class="flex flex-col gap-2">
	<label class="text-sm font-medium text-boutique-700">Pilih Kecamatan</label>
	<div class="flex flex-wrap gap-2">
		{#each kecamatans as kec}
			<Chip selected={selected === kec} onclick={() => onselect(kec)}>{kec}</Chip>
		{/each}
	</div>
</div>
