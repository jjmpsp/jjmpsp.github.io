import { getCollection } from 'astro:content';
import { pageUrl } from './urls';
import { getPublishedPosts } from './tags';
import { formatDate } from './dates';

export interface IndexEntry {
	title: string;
	url: string;
	description: string;
	section: string;
	tags: string[];
	date?: string; // ISO date, for sorting
	displayDate?: string; // "1st of October, 2025"
}

/** Every content page on the site, grouped into sections, for the sitemap and search pages. */
export async function getSiteIndex(): Promise<IndexEntry[]> {
	const published = <T extends { data: { draft?: boolean } }>(items: T[]) => items.filter((i) => !i.data.draft);

	const collections = [
		{ name: 'projects', section: 'Work & Projects', base: '/projects' },
		{ name: 'portfolio', section: 'Portfolio', base: '/portfolio' },
		{ name: 'travel', section: 'Travel', base: '/travel' },
		{ name: 'money_savings', section: 'Money Saving Tips', base: '/money-saving' },
		{ name: 'product_reviews', section: 'Product Reviews', base: '/product-reviews' },
		{ name: 'resources', section: 'Resources', base: '/resources' },
	] as const;

	const entries: IndexEntry[] = (await getPublishedPosts()).map((post) => ({
		title: post.data.title,
		url: pageUrl(`/blog/${post.slug}`),
		description: post.data.description ?? '',
		section: 'Writing',
		tags: post.data.tags ?? [],
		date: post.data.date.toISOString().slice(0, 10),
		displayDate: formatDate(post.data.date),
	}));

	for (const { name, section, base } of collections) {
		const items = published(await getCollection(name));
		items.sort((a, b) => a.data.title.localeCompare(b.data.title));
		for (const item of items) {
			entries.push({
				title: item.data.title,
				url: pageUrl(`${base}/${item.slug}`),
				description: item.data.description ?? '',
				section,
				tags: item.data.tags ?? [],
			});
		}
	}

	return entries;
}

/** Stand-alone pages that are not part of a collection. */
export const staticPages = [
	{ title: 'Home', url: '/' },
	{ title: 'About Joel Murphy', url: '/about.html' },
	{ title: 'Technical skills', url: '/about/technical-skills.html' },
	{ title: 'Personal life', url: '/about/personal-life.html' },
	{ title: 'Writing', url: '/blog.html' },
	{ title: 'Tags', url: '/tags.html' },
	{ title: 'Work & Projects', url: '/projects.html' },
	{ title: 'Portfolio', url: '/portfolio.html' },
	{ title: 'Travel', url: '/travel.html' },
	{ title: 'Money Saving Tips', url: '/money-saving.html' },
	{ title: 'Product Reviews', url: '/product-reviews.html' },
	{ title: 'Resources', url: '/resources.html' },
	{ title: 'Contact', url: '/contact.html' },
	{ title: 'Search', url: '/search.html' },
	{ title: 'Credits', url: '/credits.html' },
	{ title: 'Cookie Policy', url: '/cookie-policy.html' },
	{ title: 'Disclaimer', url: '/disclaimer.html' },
	{ title: 'RSS feed', url: '/rss.xml' },
	{ title: 'XML sitemap', url: '/sitemap-index.xml' },
];
