<script lang="ts">
	import type { ShippingOption } from '$lib/types/order';

	let { options, selected, onselect }: {
		options: ShippingOption[];
		selected: string | null;
		onselect: (kurir: string) => void;
	} = $props();
</script>

<div class="space-y-2">
	<label class="text-sm font-medium text-boutique-700">Pilih Kurir</label>
	{#if options.length === 0}
		<p class="text-sm text-boutique-400">Pilih kecamatan terlebih dahulu</p>
	{:else}
		<div class="space-y-2">
			{#each options as opt}
				<button
					class="w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200 {selected === opt.kurir + '-' + opt.layanan ? 'border-boutique-900 bg-boutique-50' : 'border-boutique-200 hover:border-boutique-400'}"
					onclick={() => onselect(opt.kurir + '-' + opt.layanan)}
				>
					<div class="text-left">
						<p class="text-sm font-medium text-boutique-900">{opt.kurir} - {opt.layanan}</p>
						<p class="text-xs text-boutique-500">Estimasi {opt.estimasi}</p>
					</div>
					<p class="text-sm font-semibold text-boutique-900">Rp {opt.tarif.toLocaleString('id-ID')}</p>
				</button>
			{/each}
		</div>
	{/if}
</div>
