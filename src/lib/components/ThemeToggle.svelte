<script lang="ts">
	import { onMount } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';

	// Only used for aria-pressed. The icons don't need it (see below).
	let dark = $state(false);

	// onMount runs only in the browser, after the component appears.
	// The script in app.html has already set the class, so we just read it.
	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function toggle() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		try {
			localStorage.setItem('theme', dark ? 'dark' : 'light');
		} catch {
			// Storage blocked: the theme still switches, it just won't be remembered
		}
	}
</script>

<button
	type="button"
	class="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
	aria-label={m.theme_toggle_label()}
	aria-pressed={dark}
	onclick={toggle}
>
	<!-- The icon is picked with CSS (dark:block / dark:hidden), not with `dark`,
	     so it's already correct in the prerendered HTML before any JavaScript runs.
	     Icons from Lucide (ISC license): moon, sun. -->
	<svg
		class="size-6 dark:hidden"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
	</svg>
	<svg
		class="hidden size-6 dark:block"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="4" />
		<path
			d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
		/>
	</svg>
</button>
