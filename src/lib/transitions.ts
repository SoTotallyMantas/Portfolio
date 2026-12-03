import { slide, type SlideParams } from 'svelte/transition';
import { cubicOut } from 'svelte/easing';

/**
 * A custom Svelte transition: Svelte's built-in `slide` (animates height) plus a fade.
 *
 * A transition is just a function that returns { duration, easing, css(t, u) }.
 * Svelte calls css() for every frame with t going 0 → 1 (in) or 1 → 0 (out).
 * Here we take slide's CSS and add `opacity: t` to it.
 *
 * Usage: <div transition:slideFade> or <div transition:slideFade={{ duration: 500 }}>
 */
export function slideFade(node: Element, params: SlideParams = {}) {
	const s = slide(node, { duration: 350, easing: cubicOut, ...params });
	return {
		...s,
		css: (t: number, u: number) => `${s.css?.(t, u) ?? ''}; opacity: ${t};`
	};
}
