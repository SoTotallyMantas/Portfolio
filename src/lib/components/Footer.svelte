<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { contactItems } from '#lib/data/contact.js';

	const year = new Date().getFullYear();

	// Reuse the contact data, so each URL is defined in one place (contact.ts)
	const socials = contactItems.filter((item) => item.kind === 'linkedin' || item.kind === 'github');
</script>

<footer class="border-t border-neutral-200 dark:border-neutral-800">
	<!-- flex-wrap: on narrow phones the links drop below the copyright instead of squeezing it -->
	<div
		class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-neutral-600 sm:px-6 dark:text-neutral-400"
	>
		<p>{m.footer_copyright({ year })}</p>
		<ul class="flex gap-6 font-medium">
			{#each socials as item (item.kind)}
				<li>
					<a
						href={item.href}
						target="_blank"
						rel="external noopener noreferrer"
						class="hover:text-neutral-900 hover:underline dark:hover:text-neutral-100"
						>{item.label()}</a
					>
				</li>
			{/each}
		</ul>
	</div>
</footer>
