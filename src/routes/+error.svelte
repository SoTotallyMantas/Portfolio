<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import { SITE_NAME } from '#lib/site.js';
</script>

<svelte:head>
	<title>{page.status} · {SITE_NAME}</title>
	<!-- noindex: search engines must never list an error page -->
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="py-16 text-center">
	<p class="text-6xl font-bold text-neutral-300 dark:text-neutral-700">{page.status}</p>
	<h1 class="mt-4 text-2xl font-bold">
		{page.status === 404 ? m.error_not_found() : m.error_generic()}
	</h1>
	<a
		href={resolve(localizeHref('/') as Path)}
		class="mt-8 inline-block rounded-lg bg-neutral-900 px-5 py-2.5 font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
		>{m.error_back_home()}</a
	>
</div>
