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

/** The image to show for a trip: its featured image if the file exists, else its first photo. */
export function coverImage(trip: Trip): string | undefined {
	const featured = trip.data.featuredImage && `/static/img/countries/${trip.data.featuredImage}`;
	if (featured && fs.existsSync(path.join(process.cwd(), 'public', featured))) return featured;
	return trip.data.images?.[0];
}
