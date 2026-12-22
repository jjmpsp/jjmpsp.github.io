// Full page text for site search, so a search finds words anywhere in a page and not only
// in its title, tags and summary. Served as /search-text.json and loaded by the search page.
import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { getPublishedPosts } from './tags';
import { pageUrl } from './urls';
import { wikiText, type Trip } from './travel';
import { roles, otherWork, education, voluntary, events, type Role } from '../data/career';

const MAX = 20_000; // characters per page: plenty for matching, keeps the file small

/** Markdown or HTML -> lowercase plain words. */
export function plainText(src: string): string {
	return src
		.replace(/^---[\s\S]*?\n---/, ' ') // front matter
		.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1') // images: keep the alt text
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links: keep the link text
		.replace(/<[^>]+>/g, ' ')
		.replace(/&[a-z]+;|&#\d+;/gi, ' ')
		.replace(/[#*_`>|~=]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.toLowerCase()
		.slice(0, MAX);
}

const roleText = (r: Role) => [r.org, r.role, r.when, r.summary, ...(r.highlights ?? [])].filter(Boolean).join('. ');

/** Pages that aren't in a collection, with the text to search. */
export async function extraSearchPages() {
	const md = (file: string) => fs.readFileSync(path.join(process.cwd(), 'src/pages', file), 'utf8');
	const meta = (file: string) => {
		const fm = md(file).match(/^---[\s\S]*?\n---/)?.[0] ?? '';
		const get = (k: string) => fm.match(new RegExp(`^${k}:\\s*["']?(.*?)["']?\\s*$`, 'm'))?.[1] ?? '';
		return { title: get('title'), description: get('description') };
	};
	const page = (file: string, url: string, section: string) => ({ ...meta(file), url, section, tags: [] as string[], text: plainText(md(file)) });
	return [
		{
			title: 'Career',
			url: '/career.html',
			section: 'About',
			tags: [],
			description: 'Roles, client work, education, voluntary work and events, from first apps to now.',
			text: plainText([...roles, ...otherWork, ...education, ...voluntary, ...events].map(roleText).join(' ')),
		},
		page('about.md', '/about.html', 'About'),
		page('about/technical-skills.md', '/about/technical-skills.html', 'About'),
		page('about/personal-life.md', '/about/personal-life.html', 'About'),
	];
}

/** url -> searchable text, for every page in the search index. */
export async function getSearchText(): Promise<Record<string, string>> {
	const out: Record<string, string> = {};
	for (const post of await getPublishedPosts()) out[pageUrl(`/blog/${post.id}`)] = plainText(post.body ?? '');
	const collections = [
		['projects', '/projects'], ['portfolio', '/portfolio'], ['travel', '/travel'],
		['money_savings', '/money-saving'], ['product_reviews', '/product-reviews'], ['resources', '/resources'],
	] as const;
	for (const [name, base] of collections) {
		for (const item of await getCollection(name, ({ data }) => !data.draft)) {
			const wiki = name === 'travel' ? wikiText(item as Trip) : '';
			out[pageUrl(`${base}/${item.id}`)] = plainText(`${item.body ?? ''}\n\n${wiki}`);
		}
	}
	for (const p of await extraSearchPages()) out[p.url] = p.text;
	return out;
}
