<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		children: Snippet; // whatever is placed between <Section> ... </Section>
	}

	let { title, children }: Props = $props();
</script>

<section class="py-8">
	<h2 class="mb-4 text-2xl font-bold">{title}</h2>
	{@render children()}
</section>
