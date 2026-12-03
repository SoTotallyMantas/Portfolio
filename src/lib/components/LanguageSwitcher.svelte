<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getLocale, locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';

	const current = getLocale();
</script>

<ul class="flex gap-2 text-sm" aria-label={m.language_label()}>
	{#each locales as locale (locale)}
		<li>
			<a
				href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}
				hreflang={locale}
				data-sveltekit-reload
				aria-current={locale === current ? 'true' : undefined}
				class={[
					'rounded px-2 py-1 uppercase',
					locale === current
						? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
						: 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
				]}
			>
				{locale}
			</a>
		</li>
	{/each}
</ul>
