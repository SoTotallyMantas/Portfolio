import { m } from '#lib/paraglide/messages.js';

export interface SkillGroup {
	id: string;
	title: () => string; // message function, called at render time
	items: string[];
}

export const skillGroups: SkillGroup[] = [
	{
		id: 'languages',
		title: m.skills_languages,
		items: ['TypeScript', 'JavaScript', 'C#', 'SQL']
	},
	{
		id: 'frontend',
		title: m.skills_frontend,
		items: ['Svelte / SvelteKit', 'HTML', 'CSS', 'Tailwind CSS']
	},
	{
		id: 'tools',
		title: m.skills_tools,
		items: ['Git', 'Node.js', '.NET', 'Cloudflare']
	}
];
