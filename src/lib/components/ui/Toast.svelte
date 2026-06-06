<script lang="ts">
	import { toast, type ToastMessage } from '$lib/stores/toast';

	let messages: ToastMessage[] = $state([]);
	toast.subscribe((v) => messages = v);

	let iconMap: Record<string, string> = {
		success: '✓',
		error: '✕',
		info: 'ℹ'
	};

	let bgMap: Record<string, string> = {
		success: 'bg-green-600',
		error: 'bg-red-600',
		info: 'bg-boutique-800'
	};
</script>

{#if messages.length > 0}
	<div class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
		{#each messages as msg (msg.id)}
			<div class="{bgMap[msg.type]} text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 min-w-[280px] animate-slide-up">
				<span class="text-lg">{iconMap[msg.type]}</span>
				<span class="text-sm font-medium flex-1">{msg.message}</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	@keyframes slide-up {
		from { opacity: 0; transform: translateY(16px); }
		to { opacity: 1; transform: translateY(0); }
	}
	.animate-slide-up {
		animation: slide-up 0.3s ease-out;
	}
</style>
