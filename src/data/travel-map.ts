// Where each travel page goes on the map on /travel.html.
// country: the country's name in the Natural Earth map data (world-atlas), so it is shaded as visited
//   and clicking it opens this page. One page per country gets the click; see COUNTRY_PAGE below.
// at: [latitude, longitude] for the page's pin, usually the capital or the city visited. Pins that
//   would sit on top of each other (Rome and Vatican City, Vienna and Bratislava) are moved apart.
// No pin for Great Britain: it is the overview of England, Scotland and Wales, which have their own.
export const PLACES: Record<string, { country: string; at?: [number, number] }> = {
	johannesburg: { country: 'South Africa', at: [-26.2, 28.05] },
	israel: { country: 'Israel', at: [32.08, 34.78] },
	palestine: { country: 'Palestine', at: [31.9, 35.2] },
	andorra: { country: 'Andorra', at: [42.51, 1.52] },
	austria: { country: 'Austria', at: [48.21, 16.37] },
	belgium: { country: 'Belgium', at: [50.85, 4.35] },
	'bosnia-herzegovina': { country: 'Bosnia and Herz.', at: [43.86, 18.41] },
	bulgaria: { country: 'Bulgaria', at: [42.7, 23.32] },
	croatia: { country: 'Croatia', at: [45.81, 15.98] },
	cyprus: { country: 'Cyprus', at: [34.77, 32.42] },
	'czech-republic': { country: 'Czechia', at: [50.08, 14.44] },
	denmark: { country: 'Denmark', at: [55.68, 12.57] },
	england: { country: 'United Kingdom', at: [51.51, -0.13] },
	estonia: { country: 'Estonia', at: [59.44, 24.75] },
	finland: { country: 'Finland', at: [60.17, 24.94] },
	france: { country: 'France', at: [48.86, 2.35] },
	germany: { country: 'Germany', at: [52.52, 13.4] },
	'great-britain': { country: 'United Kingdom' },
	greece: { country: 'Greece', at: [37.98, 23.73] },
	hungary: { country: 'Hungary', at: [47.5, 19.04] },
	iceland: { country: 'Iceland', at: [64.15, -21.94] },
	ireland: { country: 'Ireland', at: [53.35, -6.26] },
	italy: { country: 'Italy', at: [43.77, 11.26] },
	latvia: { country: 'Latvia', at: [56.95, 24.11] },
	liechtenstein: { country: 'Liechtenstein', at: [47.14, 9.52] },
	lithuania: { country: 'Lithuania', at: [54.69, 25.28] },
	malta: { country: 'Malta', at: [35.9, 14.51] },
	netherlands: { country: 'Netherlands', at: [52.37, 4.9] },
	norway: { country: 'Norway', at: [59.91, 10.75] },
	poland: { country: 'Poland', at: [52.23, 21.01] },
	portugal: { country: 'Portugal', at: [38.72, -9.14] },
	romania: { country: 'Romania', at: [44.43, 26.1] },
	scotland: { country: 'United Kingdom', at: [55.95, -3.19] },
	serbia: { country: 'Serbia', at: [44.79, 20.45] },
	slovakia: { country: 'Slovakia', at: [48.74, 19.15] },
	slovenia: { country: 'Slovenia', at: [46.06, 14.51] },
	spain: { country: 'Spain', at: [40.42, -3.7] },
	sweden: { country: 'Sweden', at: [59.33, 18.07] },
	switzerland: { country: 'Switzerland', at: [46.95, 7.45] },
	turkey: { country: 'Turkey', at: [41.01, 28.98] },
	'vatican-city': { country: 'Vatican', at: [41.9, 12.45] },
	wales: { country: 'United Kingdom', at: [51.48, -3.18] },
	canada: { country: 'Canada', at: [45.42, -75.7] },
	'united-states': { country: 'United States of America', at: [38.91, -77.04] },
};

/** Which page a click on a shared country opens. */
export const COUNTRY_PAGE: Record<string, string> = { 'United Kingdom': 'great-britain' };

/**
 * Continents, for the travel statistics and the globe's continent buttons.
 * total: the number of sovereign countries in it (the 193 UN members plus Vatican City and
 * Palestine, 195 in all), grouped as Worldometer does, except that Turkey and Cyprus count as
 * Europe here, matching where their pages sit on this site. So Europe has 46 and Asia 46.
 * view: where the globe spins to: [longitude, latitude] at the centre, and the globe's radius.
 */
export const CONTINENTS: { key: string; label: string; total: number; view: { centre: [number, number]; radius: number } }[] = [
	{ key: 'europe', label: 'Europe', total: 46, view: { centre: [14, 50], radius: 860 } },
	{ key: 'asia', label: 'Asia', total: 46, view: { centre: [88, 34], radius: 420 } },
	{ key: 'africa', label: 'Africa', total: 54, view: { centre: [20, 2], radius: 500 } },
	{ key: 'north-america', label: 'North America', total: 23, view: { centre: [-100, 45], radius: 500 } },
	{ key: 'south-america', label: 'South America', total: 12, view: { centre: [-60, -20], radius: 540 } },
	{ key: 'oceania', label: 'Oceania', total: 14, view: { centre: [145, -25], radius: 560 } },
];
export const WORLD_VIEW = { centre: [-15, 28] as [number, number], radius: 300 };
export const SOVEREIGN_TOTAL = 195;

/** Joel's home, for "furthest from home": Cardiff. */
export const HOME = { name: 'Cardiff', at: [51.48, -3.18] as [number, number] };
