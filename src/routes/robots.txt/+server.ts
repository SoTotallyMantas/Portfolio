import type { RequestHandler } from './$types';

// Generated instead of a static file, because the Sitemap line needs the site's full address,
// which comes from `paths.origin` in vite.config.ts. Saved as /robots.txt at build time.
export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	const body = `# allow crawling everything
User-agent: *
Disallow:

Sitemap: ${url.origin}/sitemap.xml
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
