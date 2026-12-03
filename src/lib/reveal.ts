import type { Attachment } from 'svelte/attachments';

/**
 * Scroll-reveal attachment. Use it together with the `reveal` CSS class (see layout.css):
 *
 *   <div class="reveal" {@attach reveal}>...</div>
 *
 * An attachment is a function Svelte calls with the real DOM element once it's on the page.
 * Whatever it returns is called when the element is removed (cleanup).
 *
 * IntersectionObserver tells us when the element scrolls into view. We then add the class
 * `revealed`, and the CSS transition in layout.css animates it in. Only once per element.
 */
export const reveal: Attachment<HTMLElement> = (node) => {
	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('revealed');
				observer.disconnect();
			}
		},
		// Trigger when 15% of the element is visible, and a bit before it reaches the bottom edge
		{ threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
	);
	observer.observe(node);

	return () => observer.disconnect();
};
