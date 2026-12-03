<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	// Accepts any normal <svg> attribute (class, aria-*, ...).
	// `class` is a reserved word in JS, so it's renamed to `className` while destructuring.
	let { class: className = 'size-6', ...rest }: SVGAttributes<SVGSVGElement> = $props();
</script>

<!-- Same paths as src/lib/assets/braces.svg (Lucide "braces" icon, ISC license).
     stroke="currentColor" = use the surrounding text color, so Tailwind text-* classes set its color. -->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
	{...rest}
>
	<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
	<path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
</svg>
