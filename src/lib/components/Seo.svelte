<script lang="ts">
	import { page } from '$app/state';
	import { deLocalizeHref, getLocale, locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { OG_IMAGE, SITE_NAME, absoluteUrl } from '#lib/site.js';

	interface Props {
		/** Page name, e.g. "Projects". Leave out on the home page to show just the site name. */
		title?: string;
		/** One sentence shown under the link in search results */
		description: string;
	}

	let { title, description }: Props = $props();

	const fullTitle = $derived(title ? `${title} · ${SITE_NAME}` : SITE_NAME);

	// The page's path without the /lt prefix, e.g. '/projects'
	const path = $derived(deLocalizeHref(page.url.pathname));

	// Absolute URLs are required for canonical/hreflang/og. The origin comes from `paths.origin`
	// in vite.config.ts while prerendering, and from the real request otherwise.
	const absolute = (pathname: string) => absoluteUrl(page.url.origin, pathname);
</script>

<!-- <svelte:head> puts these tags into the page's <head>, wherever the component is used -->
<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />

	<!-- Open Graph: used for the preview card when the link is shared (LinkedIn, Messenger, Slack...) -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={absolute(page.url.pathname)} />
	<meta property="og:locale" content={getLocale() === 'lt' ? 'lt_LT' : 'en_US'} />
	<meta property="og:image" content={absolute(OG_IMAGE)} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={SITE_NAME} />
	<!-- X/Twitter uses its own tag to show the big image preview -->
	<meta name="twitter:card" content="summary_large_image" />

	<!-- canonical = "this is the main URL of this page" -->
	<link rel="canonical" href={absolute(page.url.pathname)} />

	<!-- hreflang tells search engines that /projects and /lt/projects are the same page in
	     two languages, so each language shows up for the right searchers.
	     x-default = the version for everyone else (English). -->
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={absolute(localizeHref(path, { locale }))} />
	{/each}
	<link
		rel="alternate"
		hreflang="x-default"
		href={absolute(localizeHref(path, { locale: 'en' }))}
	/>
</svelte:head>
