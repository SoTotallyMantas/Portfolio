<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import Logo from './Logo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	const links = [
		{ href: '/', label: m.nav_home },
		{ href: '/projects', label: m.nav_projects },
		{ href: '/timeline', label: m.nav_timeline },
		{ href: '/contact', label: m.nav_contact }
	] as const;

	// Strip the /lt prefix so '/lt/projects' and '/projects' both count as the Projects page.
	const currentPath = $derived(deLocalizeHref(page.url.pathname));

	// $state makes a variable reactive
	let menuOpen = $state(false);

	// Runs after every navigation, so the mobile menu closes itself.
	afterNavigate(() => {
		menuOpen = false;
	});
</script>

<!-- A snippet is a reusable chunk of markup inside this component.
     The same links are rendered twice: in the desktop bar and in the mobile dropdown. -->
{#snippet navLinks(listClass: string)}
	<ul class={listClass}>
		{#each links as link (link.href)}
			<li>
				<a
					href={resolve(localizeHref(link.href) as Path)}
					aria-current={currentPath === link.href ? 'page' : undefined}
					class="decoration-2 underline-offset-8 hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-blue-600 dark:aria-[current=page]:decoration-blue-400"
				>
					{link.label()}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<header class="border-b border-neutral-200 dark:border-neutral-800">
	<nav class="mx-auto max-w-6xl px-4 py-4 sm:px-6" aria-label={m.nav_label()}>
		<div class="flex items-center justify-between gap-4">
			<a
				href={resolve(localizeHref('/') as Path)}
				class="flex items-center gap-2 text-lg font-semibold"
			>
				<!-- Change size-* and text-* here to adjust the logo -->
				<Logo class="size-6 text-neutral-900 dark:text-neutral-100" />
				Mantas Trojanovskis
			</a>

			<!-- Desktop: hidden below the `sm` breakpoint (640px), flex from there up -->
			<div class="hidden items-center gap-6 sm:flex">
				{@render navLinks('flex gap-6')}
				<LanguageSwitcher />
				<ThemeToggle />
			</div>

			<!-- Mobile: theme toggle + menu button, only below `sm` -->
			<div class="flex items-center gap-1 sm:hidden">
				<ThemeToggle />
				<button
					type="button"
					class="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
					aria-expanded={menuOpen}
					aria-controls="mobile-menu"
					aria-label={menuOpen ? m.menu_close() : m.menu_open()}
					onclick={() => (menuOpen = !menuOpen)}
				>
					<svg
						class="size-6"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						{#if menuOpen}
							<path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
						{:else}
							<path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
						{/if}
					</svg>
				</button>
			</div>
		</div>

		{#if menuOpen}
			<div
				id="mobile-menu"
				class="mt-4 flex flex-col gap-4 border-t border-neutral-200 pt-4 sm:hidden dark:border-neutral-800"
			>
				{@render navLinks('flex flex-col gap-3')}
				<LanguageSwitcher />
			</div>
		{/if}
	</nav>
</header>
