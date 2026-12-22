import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Trip = CollectionEntry<'travel'>;

/** Country/city pages (not the travel guides), excluding drafts. */
export async function getTrips(): Promise<Trip[]> {
	const items = await getCollection('travel', ({ id, data }) => !data.draft && !id.startsWith('guides/'));
	return items.sort((a, b) => placeName(a).localeCompare(placeName(b)));
}

/**
 * How many countries Joel has visited: the one number used everywhere on the site.
 * Each trip page counts once, with two rules:
 * - England, Scotland and Wales count as separate countries, so the Great Britain
 *   overview page isn't counted on top of them.
 * - A city page counts as its country (Johannesburg is South Africa).
 */
export async function countCountries(): Promise<number> {
	return (await getTrips()).filter((t) => !NOT_COUNTED.has(t.id)).length;
}
const NOT_COUNTED = new Set(['europe/great-britain']);

/** The sentence that explains the count, shown on the travel page. */
export const COUNT_RULE = 'England, Scotland and Wales are counted separately, and Johannesburg counts as South Africa.';

/** Travel guides (articles), excluding drafts. */
export async function getGuides() {
	return getCollection('travel', ({ id, data }) => !data.draft && id.startsWith('guides/'));
}

/** "Joel's Travels in Croatia, Europe" -> "Croatia". */
export function placeName(trip: Trip): string {
	return trip.data.title
		.replace(/^Joel's Travels in (the )?/, '')
		.replace(/, (Europe|Africa|South Africa|Asia|North America)$/, '');
}

/** "europe/croatia" -> "Europe", "north-america/canada" -> "North America" */
export function regionName(trip: Trip): string {
	return trip.id.split('/')[0].split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export type Photo = { src: string; caption: string };

/** The image to show for a trip, with its caption: its featured image if the file exists, else its first photo. */
export function cover(trip: Trip): Photo | undefined {
	const featured = trip.data.featuredImage && `/static/img/countries/${trip.data.featuredImage}`;
	if (featured && fs.existsSync(path.join(process.cwd(), 'public', featured))) {
		return { src: featured, caption: trip.data.featuredImageCaption ?? `Photo of ${placeName(trip)}` };
	}
	return trip.data.images?.[0];
}

/** The photo for a place's thumbnail on the travel globe: Joel's own first photo, else the cover. */
export function mapPhoto(trip: Trip): Photo | undefined {
	return trip.data.images?.[0] ?? cover(trip);
}

/** Where that thumbnail is served (src/pages/static/img/thumbs/travel/[...slug].webp.ts). */
export const mapThumbUrl = (trip: Trip) => (mapPhoto(trip) ? `/static/img/thumbs/travel/${trip.id}.webp` : undefined);

/** Just the cover image's path. */
export function coverImage(trip: Trip): string | undefined {
	return cover(trip)?.src;
}

/** "Czech_Republic" -> its English Wikipedia URL. */
export function wikipediaUrl(article: string): string {
	return `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replace(/ /g, '_')).replace(/%2C/g, ',')}`;
}

/** The small amount of Markdown used in place facts (**bold** and [links](url)) -> safe HTML. */
export function inlineMarkdown(text: string): string {
	return text
		.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g, '<a href="$2">$1</a>');
}

/** Plain text of a place's general facts, for search and word counts. */
export function wikiText(trip: Trip): string {
	const w = trip.data.wiki;
	if (!w) return '';
	return [w.summary, ...w.facts.map((f) => `${f.label}: ${f.value}`), w.highlights].join('\n\n');
}
