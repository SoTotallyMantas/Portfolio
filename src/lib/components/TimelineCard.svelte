<script lang="ts">
	import { slideFade } from '#lib/transitions.js';
	import type { TimelineEntry } from '#lib/data/timeline.js';
	import { m } from '#lib/paraglide/messages.js';

	let { entry }: { entry: TimelineEntry } = $props();

	// kind → label message. Typed by the kind union, so a missing kind is a type error.
	const kindLabel = {
		education: m.kind_education,
		work: m.kind_work,
		certificate: m.kind_certificate
	};

	// Each card is its own component instance, so each card has its own `open` state.
	let open = $state(false);

	// A unique id per card instance (same on the server and in the browser),
	// used to connect the button to the list it shows/hides (aria-controls).
	const uid = $props.id();
</script>

<article
	class="rounded-2xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur-md sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/60"
>
	<div class="flex flex-wrap items-center justify-between gap-2">
		<span
			class="cursor-default rounded-full bg-blue-50 px-4 py-1.5 text-base font-medium text-blue-700 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-100 hover:shadow-md dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900"
			>{kindLabel[entry.kind]()}</span
		>
		<span class="text-neutral-500 dark:text-neutral-400">{entry.period}</span>
	</div>

	<h3 class="mt-3 text-xl font-semibold">{entry.title()}</h3>
	{#if entry.place}
		<p class="mt-1 text-neutral-600 dark:text-neutral-400">{entry.place}</p>
	{/if}

	{#if entry.summary}
		<p class="mt-4 text-lg text-neutral-700 dark:text-neutral-300">{entry.summary()}</p>
	{/if}

	{#if entry.points}
		<button
			type="button"
			class="mt-4 flex items-center gap-1 font-medium text-blue-700 hover:underline dark:text-blue-300"
			aria-expanded={open}
			aria-controls="{uid}-points"
			onclick={() => (open = !open)}
		>
			{open ? m.hide_details() : m.show_details()}
			<!-- Chevron rotates 180° when open -->
			<svg
				class={['size-5 transition-transform duration-300', open && 'rotate-180']}
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg
			>
		</button>

		{#if open}
			<!-- transition:slideFade (src/lib/transitions.ts) animates height + opacity together -->
			<ul
				id="{uid}-points"
				transition:slideFade
				class="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700 dark:text-neutral-300"
			>
				{#each entry.points as point, j (j)}
					<li>{point()}</li>
				{/each}
			</ul>
		{/if}
	{/if}
</article>
