<script lang="ts">
	import { slideFade } from '#lib/transitions.js';
	import { reveal } from '#lib/reveal.js';
	import type { Project } from '#lib/data/projects.js';
	import { m } from '#lib/paraglide/messages.js';

	interface Props {
		project: Project;
	}

	let { project }: Props = $props();

	// Same pattern as TimelineCard: each card instance has its own open/closed state
	let open = $state(false);

	const uid = $props.id();

	// Only show the "Show details" button if there's something to show.
	// $derived because `project` is a prop and could change.
	const hasDetails = $derived(!!(project.description || project.highlights));
</script>

<!-- Phones: image on top (small strip), text below.
     From `sm` (640px): side by side, text on the left, image on the right. -->
<article
	class="flex w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white/70 backdrop-blur-md sm:min-h-80 sm:flex-row dark:border-neutral-800 dark:bg-neutral-900/60"
>
	<!-- Text comes first in the HTML, so screen readers read the title before the image -->
	<div class="flex flex-1 flex-col gap-4 p-6 sm:p-8">
		<div class="flex items-center gap-2">
			<h3 class="text-2xl font-semibold">{project.title}</h3>
			{#if project.team}
				<span
					class="cursor-default rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-200 hover:shadow-md dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
					>{m.project_team_badge()}</span
				>
			{/if}
		</div>

		<p class="text-lg text-neutral-700 dark:text-neutral-300">{project.summary()}</p>

		<ul class="flex flex-wrap gap-2.5" aria-label={m.project_tech_label()}>
			{#each project.tech as tech, i (tech)}
				<!-- Same pattern as TechList: <li> = staggered scroll reveal (starts after the card
				     itself has mostly appeared: 300ms + 50ms per tag), <span> = bubble with hover -->
				<li class="reveal" style:--delay="{300 + i * 50}ms" {@attach reveal}>
					<span
						class="block cursor-default rounded-full bg-neutral-100 px-4 py-1.5 text-base transition duration-200 hover:-translate-y-0.5 hover:bg-blue-100 hover:text-blue-800 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-blue-900 dark:hover:text-blue-200"
					>
						{tech}
					</span>
				</li>
			{/each}
		</ul>

		{#if open}
			<!-- Expanded part: slides open inside the card, no page change -->
			<!-- Opens/closes together with the image column (both 300ms, no delay) -->
			<div id="{uid}-details" transition:slideFade={{ duration: 300 }} class="space-y-4">
				{#if project.description}
					{#each project.description as paragraph, i (i)}
						<p class="text-neutral-700 dark:text-neutral-300">{paragraph()}</p>
					{/each}
				{/if}

				{#if project.highlights}
					<div>
						<h4 class="mb-1 font-semibold">
							<!-- Team project → "My contribution", otherwise → "Highlights" -->
							{project.team ? m.project_my_part() : m.project_highlights()}
						</h4>
						<ul class="list-disc space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
							{#each project.highlights as highlight, i (i)}
								<li>{highlight()}</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		{/if}

		<!-- mt-auto pushes this row to the bottom of the text column -->
		<div class="mt-auto flex flex-wrap items-center gap-5 pt-2 font-medium">
			{#if hasDetails}
				<button
					type="button"
					class="flex items-center gap-1 text-blue-700 hover:underline dark:text-blue-300"
					aria-expanded={open}
					aria-controls="{uid}-details"
					onclick={() => (open = !open)}
				>
					{open ? m.hide_details() : m.show_details()}
					<svg
						class={['size-4 transition-transform duration-300', open && 'rotate-180']}
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg
					>
				</button>
			{/if}
			{#if project.repo}
				<a
					href={project.repo}
					target="_blank"
					rel="external noopener noreferrer"
					class="hover:underline">{m.project_source()}</a
				>
			{/if}
			{#if project.live}
				<a
					href={project.live}
					target="_blank"
					rel="external noopener noreferrer"
					class="hover:underline">{m.project_live()}</a
				>
			{/if}
		</div>
	</div>

	<!-- Image column. It always exists; when the card opens it shrinks to 0 (width from `sm`,
	     height on phones) and fades out. transition-all animates those changes (300ms). overflow-hidden crops the image while it shrinks.
	     order-first puts it on top on phones; sm:order-0 returns it to the right. -->
	<div
		class={[
			'order-first shrink-0 overflow-hidden transition-all duration-300 ease-out sm:order-0 sm:h-auto',
			open ? 'h-0 opacity-0 sm:w-0' : 'h-48 opacity-100 sm:w-64 md:w-80'
		]}
	>
		<!-- Fixed size inside, so the image is cropped (not squashed) while the column shrinks -->
		<div class="h-48 w-full sm:h-full sm:w-64 md:w-80">
			{#if project.image}
				<!-- enhanced:img generates AVIF/WebP in several sizes at build time.
				     `sizes` tells the browser how wide it's shown: 320px from md, 256px from sm, full width below. -->
				<enhanced:img
					src={project.image}
					alt={project.title}
					sizes="(min-width: 768px) 320px, (min-width: 640px) 256px, 100vw"
					class="h-full w-full object-cover"
				/>
			{:else}
				<!-- Placeholder -->
				<div
					class="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-200 to-neutral-400 text-6xl font-bold text-white dark:from-neutral-700 dark:to-neutral-800"
					aria-hidden="true"
				>
					{project.title[0]}
				</div>
			{/if}
		</div>
	</div>
</article>
