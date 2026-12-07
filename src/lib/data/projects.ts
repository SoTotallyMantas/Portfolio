import type { Picture } from '@sveltejs/enhanced-img';
import { m } from '#lib/paraglide/messages.js';

export interface Project {
	/** Unique id, used as the {#each} key */
	slug: string;
	/** Project names are proper nouns, so they aren't translated */
	title: string;
	/** Message function: called at render time so it follows the current language */
	summary: () => string;
	tech: string[];
	repo?: string;
	live?: string;
	/** true = a team project (shows a "Team project" badge) */
	team?: boolean;
	/** shown in the "Featured projects" section on the home page */
	featured?: boolean;
	/**
	 * Optional screenshot. Import it with `?enhanced` so it gets optimized at build time:
	 *   import chatImg from '#lib/assets/projects/chattingapp.png?enhanced';
	 *   ... image: chatImg
	 */
	images?: Picture[];
	/** Short bullet points for the detail page (message functions, like `summary`) */
	highlights?: (() => string)[];
	/** Longer text shown when the card is opened: one message per paragraph */
	description?: (() => string)[];
}

export const projects: Project[] = [
	{
		slug: 'chattingapp',
		title: 'ChattingApp',
		summary: m.project_chattingapp_summary,
		description: [m.project_chattingapp_desc1, m.project_chattingapp_desc2],
		tech: ['React', 'ASP.NET Core', 'SignalR', 'PostgreSQL', 'WebRTC (Janus)', 'Docker'],
		repo: 'https://github.com/SoTotallyMantas/ChattingApp',
		featured: true,
		images: [
			(await import('#lib/assets/voxlock.png?enhanced')).default,
			(await import('#lib/assets/voxlock2.png?enhanced')).default,
			(await import('#lib/assets/voxlock3.png?enhanced')).default
			
		],
		highlights: [
			m.project_chattingapp_h1,
			m.project_chattingapp_h2,
			m.project_chattingapp_h3,
			m.project_chattingapp_h4
		]
	},
	{
		slug: 'problemcrawler',
		title: 'ProblemCrawler',
		summary: m.project_problemcrawler_summary,
		description: [m.project_problemcrawler_desc1, m.project_problemcrawler_desc2],
		tech: ['C#', 'ASP.NET Core', 'PostgreSQL + pgvector', 'Ollama', 'Python', 'React', 'Docker'],
		repo: 'https://github.com/AdomasPartikas/ProblemCrawler',
		team: true,
		featured: true,
		images: [
			(await import('#lib/assets/problemcrawler.png?enhanced')).default,
			(await import('#lib/assets/problemcrawler2.png?enhanced')).default,
			(await import('#lib/assets/problemcrawler3.png?enhanced')).default
		],
		highlights: [
			m.project_problemcrawler_h1,
			m.project_problemcrawler_h2,
			m.project_problemcrawler_h3,
			m.project_problemcrawler_h4
		]
	},
	{
		slug: 'portfolio',
		title: 'Portfolio',
		summary: m.project_portfolio_summary,
		description: [m.project_portfolio_desc1, m.project_portfolio_desc2],
		tech: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'Paraglide', 'Cloudflare'],
		repo: 'https://github.com/SoTotallyMantas/Portfolio',
		images: [
			(await import('#lib/assets/portfolio.png?enhanced')).default,
			(await import('#lib/assets/portfolio2.png?enhanced')).default,
			(await import('#lib/assets/portfolio3.png?enhanced')).default
		],
		highlights: [m.project_portfolio_h1, m.project_portfolio_h2, m.project_portfolio_h3]
	}
];

// Derived lists live next to the data, so pages don't repeat the filter logic.
export const featuredProjects = projects.filter((p) => p.featured);
