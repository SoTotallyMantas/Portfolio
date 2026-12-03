<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Seo from '#lib/components/Seo.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects } from '#lib/data/projects.js';
	import { reveal } from '#lib/reveal.js';
</script>

<Seo title={m.projects_title()} description={m.meta_projects_description()} />

<h1 class="text-center text-4xl font-bold">{m.projects_title()}</h1>
<p
	class="mx-auto mt-3 max-w-2xl text-center text-xl leading-relaxed text-neutral-700 dark:text-neutral-300"
>
	{m.projects_intro()}
</p>

<!-- Full page width, same as the Featured projects cards on the home page -->
<div class="mt-12 flex flex-col gap-8">
	{#each projects as project, i (project.slug)}
		<!-- Fades and slides in when scrolled into view; --delay staggers the first few cards -->
		<div class="reveal" style:--delay="{Math.min(i, 3) * 120}ms" {@attach reveal}>
			<ProjectCard {project} />
		</div>
	{/each}
</div>
