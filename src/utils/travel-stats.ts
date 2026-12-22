// Statistics for the travel page, worked out from the travel pages, src/data/travel-map.ts and the
// world outlines. Countries here are sovereign states, so England, Scotland and Wales are one
// (the United Kingdom); the headline count elsewhere on the site counts them separately.
import { geoArea, geoDistance } from 'd3-geo';
import { PLACES, CONTINENTS, SOVEREIGN_TOTAL, HOME } from '../data/travel-map';
import { placeName, type Trip } from './travel';
import { pageUrl } from './urls';
import { worldCountries } from './world';

const EARTH_KM2 = 510_072_000;
const EARTH_RADIUS_KM = 6371;

export type Place = { name: string; href: string; at?: [number, number] };

export function travelStats(trips: Trip[]) {
	const slug = (t: Trip) => t.id.split('/').pop()!;
	const continentOf = (t: Trip) => t.id.split('/')[0];
	const place = (t: Trip): Place => ({ name: placeName(t), href: pageUrl(`/travel/${t.id}`), at: PLACES[slug(t)]?.at });

	// Sovereign countries visited, each in the continent of its first page.
	const countryContinent = new Map<string, string>();
	for (const t of trips) {
		const c = PLACES[slug(t)]?.country;
		if (c && !countryContinent.has(c)) countryContinent.set(c, continentOf(t));
	}

	const continents = CONTINENTS.map((c) => {
		const visited = [...countryContinent.values()].filter((k) => k === c.key).length;
		return {
			...c,
			visited,
			percent: Math.round((visited / c.total) * 100),
			places: trips.filter((t) => continentOf(t) === c.key).map(place),
		};
	});

	// Land: every country outline except Antarctica, and the visited ones among them.
	let land = 0;
	let seen = 0;
	for (const f of worldCountries()) {
		const a = geoArea(f as never);
		land += a;
		if (countryContinent.has(f.properties.name)) seen += a;
	}
	const sphere = 4 * Math.PI;

	// Records, from each place's pin.
	const pinned = trips.map(place).filter((p) => p.at);
	const by = (score: (p: Place) => number) => pinned.reduce((best, p) => (score(p) > score(best) ? p : best));
	const km = (p: Place) => geoDistance([p.at![1], p.at![0]], [HOME.at[1], HOME.at[0]]) * EARTH_RADIUS_KM;
	const furthest = by(km);

	const sovereign = countryContinent.size;
	return {
		sovereign,
		sovereignTotal: SOVEREIGN_TOTAL,
		worldPercent: Math.round((sovereign / SOVEREIGN_TOTAL) * 100),
		continentsVisited: continents.filter((c) => c.visited > 0).length,
		continentsTotal: continents.length,
		continents,
		landKm2: (seen / sphere) * EARTH_KM2,
		landPercent: Math.round((seen / land) * 100),
		photos: trips.reduce((n, t) => n + (t.data.images?.length ?? 0), 0),
		home: HOME.name,
		records: {
			furthest: { ...furthest, km: Math.round(km(furthest) / 10) * 10 },
			north: by((p) => p.at![0]),
			south: by((p) => -p.at![0]),
			west: by((p) => -p.at![1]),
			east: by((p) => p.at![1]),
		},
	};
}
