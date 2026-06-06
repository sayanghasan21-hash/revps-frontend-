<script lang="ts">
	let { children, open = false, onclose }: {
		children?: import('svelte').Snippet;
		open?: boolean;
		onclose?: () => void;
	} = $props();
</script>

{#if open}
	<div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog">
		<div class="fixed inset-0 bg-black/30" onclick={onclose}></div>
		<div class="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
			{@render children?.()}
		</div>
	</div>
{/if}
