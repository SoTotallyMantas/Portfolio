<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-neutral-200">
	<div
		class="mx-auto flex max-w-4xl items-center justify-between px-4 py-6 text-sm text-neutral-600"
	>
		<p>{m.footer_copyright({ year })}</p>
		<a
			href="https://github.com/SoTotallyMantas"
			target="_blank"
			rel="noopener noreferrer"
			class="hover:underline">GitHub</a
		>
	</div>
</footer>
