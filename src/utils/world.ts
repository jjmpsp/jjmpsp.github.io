// World outlines for the travel globe: Natural Earth 1:50m countries (world-atlas, public domain),
// thinned to 10% of their points and without Antarctica. Thinning the shared topology keeps
// neighbouring borders lined up. The build draws the first view from this, and the same data is
// served as /travel-globe.json for the browser to spin the globe.
import fs from 'node:fs';
import path from 'node:path';
import { presimplify, simplify, quantile } from 'topojson-simplify';
import { feature, quantize } from 'topojson-client';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Topology = any;
export type Country = { type: 'Feature'; geometry: unknown; properties: { name: string } };
const KEEP = 0.1;

let cached: Topology | undefined;
export function worldTopology(): Topology {
	if (cached) return cached;
	const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'node_modules/world-atlas/countries-50m.json'), 'utf8')) as Topology;
	raw.objects.countries.geometries = raw.objects.countries.geometries.filter((g: { properties?: { name: string } }) => g.properties?.name !== 'Antarctica');
	const pre = presimplify(raw);
	const thin = simplify(pre, quantile(pre, KEEP)) as Topology;
	// Keep only what the browser needs: drop the thinning weights.
	thin.arcs = thin.arcs.map((arc: number[][]) => arc.map((p) => [p[0], p[1]]));
	cached = quantize(thin, 1e4); // whole-number, delta-encoded points: a much smaller file
	return thin;
}

export function worldCountries(): Country[] {
	const t = worldTopology();
	return (feature(t, t.objects.countries) as unknown as { features: Country[] }).features;
}
