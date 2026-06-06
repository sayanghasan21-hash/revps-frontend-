<script lang="ts">
	let { children, class: className = '', href, onclick, ...rest }: {
		children?: import('svelte').Snippet;
		class?: string;
		href?: string;
		onclick?: () => void;
		[key: string]: unknown;
	} = $props();

	let classes = $derived(
		'inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ' + className
	);
</script>

{#if href}
	<a {href} class={classes} {...rest}>
		{@render children?.()}
	</a>
{:else}
	<button class={classes} {onclick} {...rest}>
		{@render children?.()}
	</button>
{/if}
