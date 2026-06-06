<script lang="ts">
	import { user } from '$lib/stores/user';
</script>

<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
	<h1 class="text-2xl sm:text-3xl font-display font-bold text-boutique-900 mb-8">Akun Saya</h1>

	{#if $user}
		<div class="bg-white rounded-2xl border border-boutique-100 p-6 space-y-4">
			<div class="flex justify-between">
				<span class="text-sm text-boutique-600">Nama</span>
				<span class="text-sm font-medium text-boutique-900">{$user.nama}</span>
			</div>
			<div class="flex justify-between">
				<span class="text-sm text-boutique-600">Email</span>
				<span class="text-sm font-medium text-boutique-900">{$user.email}</span>
			</div>
			<div class="flex justify-between">
				<span class="text-sm text-boutique-600">Role</span>
				<span class="text-sm font-medium capitalize text-boutique-900">{$user.role}</span>
			</div>
		</div>
	{:else}
		<div class="text-center py-16">
			<p class="text-boutique-400 text-lg">Belum login</p>
			<p class="text-sm text-boutique-500 mt-2">Fitur login akan segera tersedia</p>
		</div>
	{/if}
</div>
