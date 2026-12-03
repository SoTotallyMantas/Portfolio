<script lang="ts">
	import type { TimelineEntry } from '#lib/data/timeline.js';
	import TimelineIcon from './TimelineIcon.svelte';
	import TimelineCard from './TimelineCard.svelte';
	import { reveal } from '#lib/reveal.js';

	let { entries }: { entries: TimelineEntry[] } = $props();
</script>

<div class="relative">
	<!-- The one big line. Phones: 24px from the left. From `md`: in the middle.
	     -translate-x-1/2 shifts it back by half its own width, so it's exactly centered on that point. -->
	<div
		class="absolute inset-y-0 left-6 w-1 -translate-x-1/2 rounded-full bg-blue-200 md:left-1/2 dark:bg-blue-800"
		aria-hidden="true"
	></div>

	<ol class="space-y-10">
		{#each entries as entry, i (entry.id)}
			<!-- {@const} declares a local value inside a block: even items go left, odd go right (from md) -->
			{@const left = i % 2 === 0}

			<!-- reveal: slides in from its own side when scrolled into view (see layout.css) -->
			<li
				class={[
					'reveal relative pl-16 md:w-1/2',
					left ? 'reveal-left md:pr-14 md:pl-0' : 'reveal-right md:ml-auto md:pl-14'
				]}
				style:--delay="{Math.min(i, 2) * 120}ms"
				{@attach reveal}
			>
				<!-- Icon circle on the line. Phones: at the line (left-6).
				     From md: left cards end at the line (left-full), right cards start at it (left-0). -->
				<span
					class={[
						'absolute top-6 left-6 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-blue-200 bg-white text-blue-600 dark:border-blue-800 dark:bg-neutral-900 dark:text-blue-400',
						left ? 'md:left-full' : 'md:left-0'
					]}
					aria-hidden="true"
				>
					<TimelineIcon kind={entry.kind} />
				</span>

				<TimelineCard {entry} />
			</li>
		{/each}
	</ol>
</div>
