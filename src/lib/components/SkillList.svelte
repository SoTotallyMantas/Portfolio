<script lang="ts">
	import type { SkillGroup } from '#lib/data/skills.js';

	let { groups }: { groups: SkillGroup[] } = $props();
</script>

<div class="grid gap-6 md:grid-cols-3">
	{#each groups as group (group.id)}
		<div>
			<h3 class="mb-2 font-semibold">{group.title()}</h3>
			<ul class="flex flex-wrap gap-2">
				{#each group.items as item (item)}
					<li class="rounded-full bg-neutral-100 px-3 py-1 text-sm">{item}</li>
				{/each}
			</ul>
		</div>
	{/each}
</div>
