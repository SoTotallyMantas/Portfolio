<script lang="ts">
    import type { Project } from '#lib/data/projects.js';
    interface Props {
        project: Project;
        onclose: () => void;
    }
    
    let { project, onclose }: Props = $props();

    let index = $state(0);
    let closing = $state(false);

    const images = $derived(project.images ?? []);
    const current = $derived(images[index]);
    const hasMany = $derived(images.length > 1);

    function next() {
        index = (index + 1) % images.length;
    }

    function prev() {
        index = (index - 1 + images.length) % images.length;
    }

    function modal(node: HTMLDialogElement) {
        node.showModal();
    }
    function requestClose() {
        if (closing) return;
        closing = true;
        setTimeout(onclose, 150);
    }
    function onkeydown(e: KeyboardEvent) {
        if (!hasMany) return;
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    }
    function backdropClick(e: MouseEvent) {
        if (e.target === e.currentTarget) {
            requestClose();
        }
}
</script>
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	use:modal
	{onkeydown}
	oncancel={(e) => {
		e.preventDefault();
		requestClose();
	}}
	onclick={backdropClick}
    class:closing
	class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-4 backdrop:bg-black/80 open:flex"
>
	<div
		class="flex max-h-full w-fit max-w-full flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-2xl dark:border-neutral-700 dark:bg-neutral-900"
	>
            {#if images.length}
                <div class="relative bg-neutral-100 dark:bg-neutral-800">
                    {#each images as img, i (i)}
                        <!-- Only the active slide takes up space; the others stay mounted but hidden -->
                        <div class={[i !== index && 'hidden', i === index && 'slide']} aria-hidden={i !== index}>
                            <enhanced:img
                                src={img}
                                alt={project.title}
                                sizes="90vw"
                                class="block h-auto max-h-[75vh] w-auto max-w-[calc(100vw-2rem)]"
                            />
                        </div>
                    {/each}

                <button
                    type="button"
                    onclick={requestClose}
                    aria-label="Close"
                    class="absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                    <svg
                        class="size-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                </button>

                {#if hasMany}
                    <button
                        type="button"
                        onclick={prev}
                        aria-label="Previous image"
                        class="absolute top-1/2 left-2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 px-3 py-2 text-white transition hover:bg-black/80"
                    >
                        ‹
                    </button>
                    <button
                        type="button"
                        onclick={next}
                        aria-label="Next image"
                        class="absolute top-1/2 right-2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 px-3 py-2 text-white transition hover:bg-black/80"
                    >
                        ›
                    </button>
                {/if}
            </div>
        {/if}

		<!-- Bottom: title and dots only -->
		<div class="flex flex-col items-start gap-3 px-5 py-4">
			<h2 class="text-lg font-semibold">{project.title}</h2>

			{#if hasMany}
				<div class="flex items-center gap-2">
					{#each images.keys() as i (i)}
						<button
							type="button"
							onclick={() => (index = i)}
							aria-label="Go to image {i + 1}"
							aria-current={i === index}
							class="h-2.5 w-2.5 rounded-full {i === index
								? 'bg-neutral-800 dark:bg-neutral-100'
								: 'bg-neutral-300 dark:bg-neutral-600'}"
						></button>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</dialog>

<style>
	dialog[open] {
        animation: dialog-in 200ms ease-out;
    }
    dialog[open]::backdrop {
        animation: backdrop-in 200ms ease-out;
    }
    dialog[open].closing {
        animation: dialog-out 150ms ease-in forwards;
    }
    dialog[open].closing::backdrop {
        animation: backdrop-out 150ms ease-in forwards;
    }
    .slide {
        animation: slide-in 450ms cubic-bezier(0.25, 0.1, 0.25, 1);
    }
    @keyframes slide-in {
        from {
            opacity: 0;
            transform: scale(0.985);
        }
        to {
            opacity: 1;
            transform: none;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .slide {
            animation: none;
        }
    }
    @keyframes dialog-in {
        from { opacity: 0; transform: scale(0.96) translateY(8px); }
        to { opacity: 1; transform: none; }
    }
    @keyframes dialog-out {
        to { opacity: 0; transform: scale(0.97); }
    }
    @keyframes backdrop-in {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes backdrop-out {
        to { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
        dialog[open],
        dialog[open]::backdrop,
        dialog[open].closing,
        dialog[open].closing::backdrop {
            animation: none;
        }
    }
</style>