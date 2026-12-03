<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/braces.svg';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { onNavigate } from '$app/navigation';

	let { children }: LayoutProps = $props();

	// Page transitions: onNavigate runs right before SvelteKit swaps the page.
	// The browser's View Transitions API snapshots the old page, we let the swap happen,
	// and the browser cross-fades old → new. Browsers without the API just skip it.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve(); // tell SvelteKit: go ahead and update the page
				await navigation.complete; // the fade ends once the new page is in place
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />
	<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
		{@render children()}
	</main>
	<Footer />
</div>
