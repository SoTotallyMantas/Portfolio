<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		children: Snippet; // whatever is placed between <Section> ... </Section>
		icon?: Snippet; // optional: a {#snippet icon()} passed by the parent, shown before the title
	}

	let { title, children, icon }: Props = $props();
</script>

<section class="py-10">
	<h2 class="mb-6 flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
		{#if icon}{@render icon()}{/if}
		{title}
	</h2>
	{@render children()}
</section>
