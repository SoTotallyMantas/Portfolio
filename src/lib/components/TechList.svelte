<script lang="ts">
	import { reveal } from '#lib/reveal.js';

	let { items }: { items: string[] } = $props();
</script>

<ul class="flex flex-wrap gap-3">
	{#each items as item, i (item)}
		<!-- Outer <li>: the scroll reveal. --delay staggers the bubbles (40ms apart) so they
		     pop in one after another. Kept separate from the bubble below, because both use
		     transitions on `translate`: the reveal's delay must not slow down the hover. -->
		<li class="reveal" style:--delay="{i * 40}ms" {@attach reveal}>
			<!-- Inner <span>: the bubble itself, with its hover lift -->
			<span
				class="block cursor-default rounded-full bg-neutral-100 px-5 py-2 text-base font-medium transition duration-200 hover:-translate-y-0.5 hover:bg-blue-100 hover:text-blue-800 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-blue-900 dark:hover:text-blue-200"
			>
				{item}
			</span>
		</li>
	{/each}
</ul>
