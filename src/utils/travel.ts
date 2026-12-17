import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Trip = CollectionEntry<'travel'>;

/** Country/city pages (not the travel guides), excluding drafts. */
export async function getTrips(): Promise<Trip[]> {
	const items = await getCollection('travel', ({ id, data }) => !data.draft && !id.startsWith('guides/'));
	return items.sort((a, b) => placeName(a).localeCompare(placeName(b)));
}

/** Travel guides (articles), excluding drafts. */
export async function getGuides() {
	return getCollection('travel', ({ id, data }) => !data.draft && id.startsWith('guides/'));
}

/** "Joel's Travels in Croatia, Europe" -> "Croatia". */
export function placeName(trip: Trip): string {
	return trip.data.title.replace(/^Joel's Travels in /, '').replace(/, (Europe|Africa|South Africa)$/, '');
}

/** "europe/croatia" -> "Europe" */
export function regionName(trip: Trip): string {
	const region = trip.slug.split('/')[0];
	return region.charAt(0).toUpperCase() + region.slice(1);
}

/** The image to show for a trip: its featured image if the file exists, else its first photo. */
export function coverImage(trip: Trip): string | undefined {
	const featured = trip.data.featuredImage && `/static/img/countries/${trip.data.featuredImage}`;
	if (featured && fs.existsSync(path.join(process.cwd(), 'public', featured))) return featured;
	return trip.data.images?.[0];
}
