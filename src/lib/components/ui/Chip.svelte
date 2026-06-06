<script lang="ts">
	let { children, selected = false, disabled = false, onclick }: {
		children?: import('svelte').Snippet;
		selected?: boolean;
		disabled?: boolean;
		onclick?: () => void;
	} = $props();

	let classes = $derived(
		'px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ' +
		(disabled
			? 'border-boutique-200 text-boutique-300 bg-boutique-50 cursor-not-allowed'
			: selected
				? 'border-boutique-900 bg-boutique-900 text-white'
				: 'border-boutique-300 text-boutique-700 hover:border-boutique-900 hover:text-boutique-900 cursor-pointer')
	);
</script>

<button class={classes} {disabled} {onclick}>
	{@render children?.()}
</button>
