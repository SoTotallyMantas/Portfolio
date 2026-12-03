import { locales, localizeHref } from '#lib/paraglide/runtime.js';
import { PAGES, absoluteUrl } from '#lib/site.js';
import type { RequestHandler } from './$types';

// A +server.ts file returns a raw response instead of a page.
// prerender = true (set explicitly here) makes the build save the response as a static file: /sitemap.xml.
export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	// url.origin = `paths.origin` from vite.config.ts while prerendering
	const link = (path: string, locale: (typeof locales)[number]) =>
		absoluteUrl(url.origin, localizeHref(path, { locale }));

	// One <url> per page per language. Each lists all language versions (xhtml:link),
	// the same information as the hreflang tags in <head>.
	const entries = PAGES.flatMap((path) =>
		locales.map(
			(locale) => `	<url>
		<loc>${link(path, locale)}</loc>
${locales.map((l) => `		<xhtml:link rel="alternate" hreflang="${l}" href="${link(path, l)}"/>`).join('\n')}
		<xhtml:link rel="alternate" hreflang="x-default" href="${link(path, 'en')}"/>
	</url>`
		)
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
