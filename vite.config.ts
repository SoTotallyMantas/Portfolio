import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			paths: {
				// The site's public address. Used while prerendering for absolute URLs
				// (canonical, hreflang, og:url); without it they'd be http://sveltekit-prerender/...
				// Your domain. Change this if the site ever moves to a different address.
				origin: 'https://mantastrojanovskis.eu'
			}
		}),

		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			strategy: ['url', 'baseLocale']
		})
	],
	// Dev-only fix: don't pre-bundle SvelteKit for server rendering. A pre-bundled copy has its own
	// HttpError class, so error(404) thrown in a load function wasn't recognised and became a 500.
	ssr: {
		optimizeDeps: { exclude: ['@sveltejs/kit'] }
	}
});
