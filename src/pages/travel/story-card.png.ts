// /travel/story-card.png: the 1200×630 picture shown when the travel story is shared on Facebook,
// LinkedIn, X and in chats. It is drawn at build time from the travel data, so the globe, the
// countries lit up on it and the numbers stay right as trips are added.
import type { APIRoute } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { getTrips, countCountries } from '../../utils/travel';
import { travelStats } from '../../utils/travel-stats';
import { worldCountries } from '../../utils/world';
import { PLACES, HOME } from '../../data/travel-map';

const W = 1200;
const H = 630;
// Fonts that exist both on a Mac and on the Ubuntu machine that builds the live site.
const FONT = "Helvetica, 'Liberation Sans', Arial, 'DejaVu Sans', sans-serif";
const AVATAR = 76;

export const GET: APIRoute = async () => {
	const trips = await getTrips();
	const countries = await countCountries();
	const stats = travelStats(trips);
	const slugOf = (id: string) => id.split('/').pop()!;
	const visited = new Set(trips.map((t) => PLACES[slugOf(t.id)]?.country).filter(Boolean));
	const pins = trips.map((t) => PLACES[slugOf(t.id)]?.at).filter((a): a is [number, number] => !!a);

	// The globe, turned to show Europe, Africa and the east of North America.
	const R = 262;
	const cx = 905;
	const cy = 322;
	const projection = geoOrthographic().scale(R).translate([cx, cy]).rotate([18, -30]).clipAngle(90);
	const path = geoPath(projection);
	const land = worldCountries()
		.map((f) => {
			const d = path(f as never);
			if (!d) return '';
			const on = visited.has(f.properties.name);
			return `<path d="${d}" fill="${on ? '#8fd16a' : '#2c4f78'}" stroke="${on ? '#d9f7c4' : '#3d6592'}" stroke-width="${on ? 1.1 : 0.6}"/>`;
		})
		.join('');
	const home: [number, number] = [HOME.at[1], HOME.at[0]];
	const arcs = pins
		.map(([lat, lon]) => path({ type: 'LineString', coordinates: [home, [lon, lat]] } as never))
		.filter(Boolean)
		.map((d) => `<path d="${d}" fill="none" stroke="#ffd27a" stroke-width="1.6" stroke-opacity="0.75" stroke-dasharray="5 4" stroke-linecap="round"/>`)
		.join('');
	const dots = pins
		.map(([lat, lon]) => {
			const visible = path({ type: 'Point', coordinates: [lon, lat] } as never);
			if (!visible) return '';
			const [x, y] = projection([lon, lat])!;
			return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="#ffd27a" stroke="#ffffff" stroke-width="1.6"/>`;
		})
		.join('');
	const [hx, hy] = projection(home)!;

	// A scatter of stars, the same every build.
	let seed = 7;
	const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
	const stars = Array.from({ length: 90 }, () => {
		const x = rand() * W;
		const y = rand() * H;
		const r = 0.6 + rand() * 1.5;
		return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#ffffff" fill-opacity="${(0.25 + rand() * 0.6).toFixed(2)}"/>`;
	}).join('');

	// A plane on its way round, top right of the globe.
	const plane = `<g transform="translate(1085 92) rotate(35) scale(1.6)"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#ffffff"/></g>`;

	const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
	<defs>
		<radialGradient id="bg" cx="0.35" cy="0.25" r="1">
			<stop offset="0" stop-color="#1f4f8a"/>
			<stop offset="0.65" stop-color="#0b1a33"/>
			<stop offset="1" stop-color="#060d1c"/>
		</radialGradient>
		<radialGradient id="sea" cx="0.4" cy="0.35" r="0.75">
			<stop offset="0" stop-color="#1d5a9a"/>
			<stop offset="1" stop-color="#0c2a52"/>
		</radialGradient>
		<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0.75" stop-color="#7fd0ff" stop-opacity="0.35"/>
			<stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/>
		</radialGradient>
		<radialGradient id="shade" cx="0.35" cy="0.3" r="0.8">
			<stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
			<stop offset="1" stop-color="#000000" stop-opacity="0.45"/>
		</radialGradient>
		<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stop-color="#ffe29a"/>
			<stop offset="0.55" stop-color="#ffb347"/>
			<stop offset="1" stop-color="#ff7e5f"/>
		</linearGradient>
	</defs>
	<rect width="${W}" height="${H}" fill="url(#bg)"/>
	${stars}
	<circle cx="${cx}" cy="${cy}" r="${R + 34}" fill="url(#glow)"/>
	<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#sea)"/>
	<path d="${path(geoGraticule10())}" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="0.8"/>
	${land}
	${arcs}
	${dots}
	<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="9" fill="#ff7e5f" stroke="#ffffff" stroke-width="2.5"/>
	<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#shade)"/>
	<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5"/>
	${plane}

	<text x="72" y="118" font-family="${FONT}" font-size="21" font-weight="700" letter-spacing="4" fill="#ffd27a">JOEL'S TRAVELS AROUND THE WORLD</text>
	<text x="66" y="282" font-family="${FONT}" font-size="168" font-weight="700" fill="#ffffff">${countries}</text>
	<text x="74" y="340" font-family="${FONT}" font-size="50" font-weight="700" fill="#ffffff">countries visited</text>
	<text x="74" y="396" font-family="${FONT}" font-size="30" fill="#c9daf0">${stats.continentsVisited} continents · ${stats.photos} photos · 1 story</text>

	<rect x="72" y="434" width="430" height="68" rx="34" fill="url(#gold)"/>
	<path d="M102 453 l20 15 l-20 15 z" fill="#3a1d00"/>
	<text x="136" y="478" font-family="${FONT}" font-size="26" font-weight="700" fill="#3a1d00">Watch the animated story</text>

	<text x="${72 + AVATAR + 18}" y="566" font-family="${FONT}" font-size="25" font-weight="700" fill="#ffffff">Joel Murphy</text>
	<text x="${72 + AVATAR + 18}" y="597" font-family="${FONT}" font-size="22" fill="#9fb6d4">joel-murphy.co.uk</text>
	<circle cx="${72 + AVATAR / 2}" cy="${540 + AVATAR / 2}" r="${AVATAR / 2 + 4}" fill="#ffffff"/>
</svg>`;

	const mask = Buffer.from(`<svg width="${AVATAR}" height="${AVATAR}"><circle cx="${AVATAR / 2}" cy="${AVATAR / 2}" r="${AVATAR / 2}"/></svg>`);
	const avatar = await sharp(join(process.cwd(), 'public/theme/img/avatar.jpg'))
		.resize(AVATAR, AVATAR)
		.composite([{ input: mask, blend: 'dest-in' }])
		.png()
		.toBuffer();

	const png = await sharp(Buffer.from(svg))
		.composite([{ input: avatar, left: 72, top: 540 }])
		.png({ compressionLevel: 9 })
		.toBuffer();

	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
