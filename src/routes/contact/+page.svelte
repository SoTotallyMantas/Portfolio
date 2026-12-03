<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Seo from '#lib/components/Seo.svelte';
	import ContactIcon from '#lib/components/ContactIcon.svelte';
	import { contactItems } from '#lib/data/contact.js';

	// "Copy" button state for the email card
	let copied = $state(false);

	async function copy(text: string) {
		// navigator.clipboard only exists in the browser. That's fine: this runs on click,
		// never while the page is being prerendered.
		await navigator.clipboard.writeText(text);
		copied = true;
		setTimeout(() => (copied = false), 2000); // back to "Copy" after 2 s
	}
</script>

<Seo title={m.contact_title()} description={m.meta_contact_description()} />

<h1 class="text-center text-4xl font-bold">{m.contact_title()}</h1>
<p
	class="mx-auto mt-3 max-w-2xl text-center text-xl leading-relaxed text-neutral-700 dark:text-neutral-300"
>
	{m.contact_intro()}
</p>

<!-- 1 column on phones and tablets. From `md` (768px): a 2-column grid where Email and Location
     take a full row each (md:col-span-2), and LinkedIn + GitHub share the row between them.
     Email needs the full width so the address and the Copy button fit on one line in both languages. -->
<ul class="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
	{#each contactItems as item (item.kind)}
		<li
			class={[
				'flex flex-wrap items-center gap-6 rounded-2xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur-md sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/60',
				(item.kind === 'email' || item.kind === 'location') && 'md:col-span-2'
			]}
		>
			<span
				class="hidden size-16 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 sm:flex dark:bg-blue-950 dark:text-blue-300"
			>
				<ContactIcon kind={item.kind} />
			</span>

			<!-- min-w-0 lets long text shrink instead of overflowing the card.
			     On phones the icon is hidden and the Copy button is w-full, so flex-wrap
			     moves it onto its own row and the address gets the whole width. -->
			<div class="min-w-0 flex-1">
				<p class="text-neutral-500 dark:text-neutral-400">{item.label()}</p>
				{#if item.href}
					<a
						href={item.href}
						target={item.kind === 'email' ? undefined : '_blank'}
						rel="external noopener noreferrer"
						class="text-xl font-semibold break-words hover:underline">{item.value()}</a
					>
				{:else}
					<p class="text-xl font-semibold">{item.value()}</p>
				{/if}
			</div>

			{#if item.kind === 'email'}
				<button
					type="button"
					class="w-full shrink-0 rounded-lg border border-neutral-300 px-4 py-2 font-medium hover:bg-neutral-100 sm:w-auto dark:border-neutral-700 dark:hover:bg-neutral-800"
					onclick={() => copy(item.value())}
				>
					{copied ? m.contact_copied() : m.contact_copy()}
				</button>
			{/if}
		</li>
	{/each}
</ul>

<!-- Screen readers announce changes inside aria-live, so "Copied!" is read out too -->
<p class="sr-only" aria-live="polite">{copied ? m.contact_copied() : ''}</p>
