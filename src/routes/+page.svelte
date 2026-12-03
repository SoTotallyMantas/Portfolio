<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import Seo from '#lib/components/Seo.svelte';
	import Section from '#lib/components/Section.svelte';
	import TechList from '#lib/components/TechList.svelte';
	import { technologies } from '#lib/data/technologies.js';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { featuredProjects } from '#lib/data/projects.js';
	import { reveal } from '#lib/reveal.js';
	import PersonSchema from '#lib/components/PersonSchema.svelte';
</script>

<!-- No title on the home page: the tab shows just the site name -->
<Seo description={m.meta_home_description()} />
<PersonSchema />

<!-- Hero. Readability: darker text colors (700 instead of 500/600) for contrast on the gradient,
     bigger sizes, and leading-relaxed (more space between lines) for the subtitle. -->
<section class="py-10 sm:py-20">
	<p
		class="text-base font-semibold tracking-wider text-blue-700 uppercase sm:text-lg dark:text-blue-300"
	>
		{m.hero_role()}
	</p>
	<h1 class="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl">{m.hero_title()}</h1>
	<p
		class="mt-6 max-w-3xl text-xl leading-relaxed text-neutral-700 sm:text-2xl dark:text-neutral-300"
	>
		{m.hero_subtitle()}
	</p>

	<div class="mt-10 flex flex-col gap-4 sm:flex-row">
		<a
			href={resolve(localizeHref('/projects') as Path)}
			class="rounded-xl bg-neutral-900 px-7 py-3.5 text-center text-lg font-semibold text-white outline-2 outline-offset-0 outline-transparent transition-all duration-200 hover:bg-neutral-700 hover:outline-blue-600 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300 dark:hover:outline-blue-400"
			>{m.hero_cta_projects()}</a
		>
		<a
			href={resolve(localizeHref('/contact') as Path)}
			class="rounded-xl border-2 border-neutral-300 bg-white/60 px-7 py-3.5 text-center text-lg font-semibold transition-all duration-200 hover:border-blue-600 hover:bg-white dark:border-neutral-700 dark:bg-neutral-900/60 dark:hover:border-blue-400 dark:hover:bg-neutral-800"
			>{m.hero_cta_contact()}</a
		>
	</div>
</section>

<!-- Full page width, like the hero and Technologies: the heading, cards and link
     all line up with the page edges. -->
<Section title={m.featured_title()}>
	<div class="flex flex-col gap-8">
		{#each featuredProjects as project, i (project.slug)}
			<!-- Fades and slides in when scrolled into view; --delay staggers the first few cards -->
			<div class="reveal" style:--delay="{Math.min(i, 3) * 120}ms" {@attach reveal}>
				<ProjectCard {project} />
			</div>
		{/each}
	</div>
	<!-- justify-end pushes the link to the right edge of the page -->
	<div class="mt-6 flex justify-end">
		<a
			href={resolve(localizeHref('/projects') as Path)}
			class="text-lg font-semibold text-blue-700 hover:underline dark:text-blue-300"
			>{m.projects_view_all()} →</a
		>
	</div>
</Section>

<Section title={m.tech_title()}>
	<TechList items={technologies} />
</Section>
