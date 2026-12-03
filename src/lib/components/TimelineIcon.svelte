<script lang="ts">
	import type { TimelineKind } from '#lib/data/timeline.js';

	let { kind }: { kind: TimelineKind } = $props();
</script>

<!-- Icons from Lucide (ISC license): graduation-cap, briefcase, book-open.
     No color set here: currentColor takes the color of the circle it sits in. -->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class="size-6"
	aria-hidden="true"
>
	{#if kind === 'education'}
		<path
			d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
		/>
		<path d="M22 10v6" />
		<path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
	{:else if kind === 'work'}
		<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
		<rect width="20" height="14" x="2" y="6" rx="2" />
	{:else}
		<path d="M12 7v14" />
		<path
			d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
		/>
	{/if}
</svg>
