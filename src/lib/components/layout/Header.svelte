<script lang="ts">
	import CartBadge from '../cart/CartBadge.svelte';
</script>

<header class="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-boutique-100">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16">
			<a href="/" class="font-display text-2xl font-bold text-boutique-900 tracking-tight">
				Boutique
			</a>
			<nav class="hidden md:flex items-center gap-8">
				<a href="/" class="text-sm font-medium text-boutique-600 hover:text-boutique-900 transition-colors">Beranda</a>
				<a href="/akun" class="text-sm font-medium text-boutique-600 hover:text-boutique-900 transition-colors">Akun</a>
				<CartBadge />
			</nav>
			<div class="flex md:hidden items-center gap-2">
				<CartBadge />
			</div>
		</div>
	</div>
</header>
