<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Seo from '#lib/components/Seo.svelte';
	import Timeline from '#lib/components/Timeline.svelte';
	import { timeline } from '#lib/data/timeline.js';
</script>

<Seo title={m.timeline_title()} description={m.meta_timeline_description()} />

<h1 class="text-center text-4xl font-bold">{m.timeline_title()}</h1>

<div class="mt-10">
	<Timeline entries={timeline} />
</div>
