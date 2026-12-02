<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import Section from '#lib/components/Section.svelte';
	import SkillList from '#lib/components/SkillList.svelte';
	import { skillGroups } from '#lib/data/skills.js';
</script>

<section class="py-8 sm:py-16">
	<p class="text-sm font-medium tracking-wide text-neutral-500 uppercase">{m.hero_role()}</p>
	<h1 class="mt-2 text-4xl font-bold sm:text-5xl">{m.hero_title()}</h1>
	<p class="mt-4 max-w-2xl text-lg text-neutral-600">{m.hero_subtitle()}</p>

	<div class="mt-8 flex flex-col gap-3 sm:flex-row">
		<a
			href={resolve(localizeHref('/projects') as Path)}
			class="rounded-lg bg-neutral-900 px-5 py-2.5 text-center font-medium text-white hover:bg-neutral-700"
			>{m.hero_cta_projects()}</a
		>
		<a
			href={resolve(localizeHref('/contact') as Path)}
			class="rounded-lg border border-neutral-300 px-5 py-2.5 text-center font-medium hover:bg-neutral-100"
			>{m.hero_cta_contact()}</a
		>
	</div>
</section>

<Section title={m.about_title()}>
	<p class="max-w-2xl text-neutral-700">{m.about_body()}</p>
</Section>

<Section title={m.skills_title()}>
	<SkillList groups={skillGroups} />
</Section>
