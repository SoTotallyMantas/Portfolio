import { m } from '#lib/paraglide/messages.js';

export type TimelineKind = 'education' | 'work' | 'certificate';

export interface TimelineEntry {
	id: string;
	kind: TimelineKind;
	/** Message function, so it follows the current language */
	title: () => string;
	/** Company or school: a proper noun, so not translated */
	place?: string;
	/** What's shown on the card, e.g. '2022 – 2026' */
	period: string;
	/** Used only for sorting: the year it ended (or will end) */
	sortYear: number;
	/** Optional one-line summary, always visible on the card */
	summary?: () => string;
	/** Optional bullet points, hidden until "Show details" is clicked */
	points?: (() => string)[];
}

const entries: TimelineEntry[] = [
	{
		id: 'ermitazas',
		kind: 'work',
		title: m.exp_warehouse_title,
		place: 'Ermitažas',
		period: '2022',
		sortYear: 2022
	},
	{
		id: 'kolegija-start',
		kind: 'education',
		title: m.edu_software_enrolled,
		place: 'Vilniaus kolegija',
		period: '2022',
		sortYear: 2022
	},
	{
		id: 'kolegija-end',
		kind: 'education',
		title: m.edu_software_graduated,
		place: 'Vilniaus kolegija',
		period: '2026',
		sortYear: 2026,
		summary: m.edu_software_summary,
		points: [m.edu_software_p1, m.edu_software_p2]
	},
	{
		id: 'telia',
		kind: 'work',
		title: m.exp_telia_title,
		place: 'Telia',
		period: '2025',
		sortYear: 2025,
		summary: m.exp_telia_summary,
		points: [m.exp_telia_p1, m.exp_telia_p2, m.exp_telia_p3]
	},
	{
		id: 'gimnazija',
		kind: 'education',
		title: m.edu_school_title,
		place: 'Vilniaus „Minties“ gimnazija',
		period: '2021',
		sortYear: 2021
	},
	{
		id: 'tnt',
		kind: 'work',
		title: m.exp_warehouse_title,
		place: 'TNT',
		period: '2021',
		sortYear: 2021
	},
	{
		id: 'kazakova',
		kind: 'certificate',
		// Old school name + its current name; "now" differs per language, so it's a message
		title: m.cert_kazakova_title,
		period: '2019 - 2020',
		sortYear: 2020
	}
];

// Oldest first: a - b sorts ascending (b - a would be newest first).
// toSorted() returns a sorted copy (sort() would change `entries` in place).
// Entries with the same year keep the order they have above.
export const timeline = entries.toSorted((a, b) => a.sortYear - b.sortYear);
