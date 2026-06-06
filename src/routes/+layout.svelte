<script lang="ts">
	import Header from '$lib/components/layout/Header.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import MobileNav from '$lib/components/layout/MobileNav.svelte';
	import CartDrawer from '$lib/components/cart/CartDrawer.svelte';
	import Toast from '$lib/components/ui/Toast.svelte';
	import '../app.css';

	let { children }: { children?: import('svelte').Snippet } = $props();
</script>

<div class="min-h-screen flex flex-col">
	<Header />
	<main class="flex-1 pb-16 md:pb-0">
		{@render children?.()}
	</main>
	<Footer />
	<MobileNav />
	<CartDrawer />
	<Toast />
</div>
