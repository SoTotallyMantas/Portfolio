import { m } from '#lib/paraglide/messages.js';

export type ContactKind = 'email' | 'linkedin' | 'github' | 'location';

export interface ContactItem {
	kind: ContactKind;
	/** Small label above the value, e.g. "Email" (message function, so it's translated) */
	label: () => string;
	/** The main text, e.g. the address or profile name */
	value: () => string;
	/** Where clicking the value goes. Leave out for plain text (like the location). */
	href?: string;
}

const email = 'mantastrojak@gmail.com';

// Order here = order on the page. Remove an item to hide it.
export const contactItems: ContactItem[] = [
	{
		kind: 'email',
		label: m.contact_email_label,
		value: () => email,
		href: `mailto:${email}`
	},
	{
		kind: 'linkedin',
		label: () => 'LinkedIn',
		value: () => 'mantas-trojanovskis',
		href: 'https://www.linkedin.com/in/mantas-trojanovskis/'
	},
	{
		kind: 'github',
		label: () => 'GitHub',
		value: () => 'SoTotallyMantas',
		href: 'https://github.com/SoTotallyMantas'
	},
	{
		kind: 'location',
		label: m.contact_location_label,
		value: m.contact_location
	}
];
