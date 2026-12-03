<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { contactItems } from '#lib/data/contact.js';
	import { SITE_NAME, absoluteUrl } from '#lib/site.js';

	/*
	 * Structured data (JSON-LD, schema.org "Person"): a machine-readable description of who
	 * the site is about. Search engines can use it for richer results when someone searches
	 * your name. It's invisible on the page.
	 */
	const data = $derived({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: SITE_NAME,
		jobTitle: m.hero_role(),
		url: absoluteUrl(page.url.origin, '/'),
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Vilnius',
			addressCountry: 'LT'
		},
		alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vilniaus kolegija' },
		// Profiles elsewhere that are also "you" (taken from contact.ts, so they stay in sync)
		sameAs: contactItems
			.filter((item) => item.kind === 'linkedin' || item.kind === 'github')
			.map((item) => item.href)
	});

	// Svelte can't put {expressions} inside a <script> tag in markup, so the whole tag is
	// built as a string. Replacing "<" means the data can never close the tag early.
	const json = $derived(JSON.stringify(data).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static data from our own files, "<" escaped above -->
	{@html `<script type="application/ld+json">${json}</` + `script>`}
</svelte:head>
