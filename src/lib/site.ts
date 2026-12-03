// Site-wide constants, shared by the Seo component, the sitemap and the structured data.

export const SITE_NAME = 'Mantas Trojanovskis';

/** Every page of the site (without the /lt prefix). Add new pages here so the sitemap lists them. */
export const PAGES = ['/', '/projects', '/timeline', '/contact'] as const;

/** Share image in /static, shown in link previews (LinkedIn, Messenger, ...). 1200×630 px. */
export const OG_IMAGE = '/og-image.png';

/**
 * Absolute URL without a trailing slash (except the root "/"), so '/lt/' and '/lt'
 * always come out the same. Search engines treat those as two different URLs.
 */
export function absoluteUrl(origin: string, pathname: string) {
	const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
	return origin + clean;
}
