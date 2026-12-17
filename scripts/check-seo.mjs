// Checks the built site in dist/ before a deploy: `npm run build && npm run check:seo`.
//  - every page has a title, description, canonical, Open Graph and X tags, and valid JSON-LD
//  - share images and redirect targets exist in the build
//  - articles carry what Google needs for Article rich results
//  - every URL in the old site's sitemap (scripts/legacy-urls.txt) still answers
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const SITE = 'https://joel-murphy.co.uk';
const errors = [];
const warnings = [];
const stats = { pages: 0, redirects: 0, types: {} };

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
	e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);

const urlFor = (file) => {
	const rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
	return SITE + (rel === '/index.html' ? '/' : rel);
};
const existsInDist = (url) => {
	const u = new URL(url, SITE);
	if (u.origin !== SITE) return true;
	let p = decodeURIComponent(u.pathname);
	if (p.endsWith('/')) p += 'index.html';
	// Match case exactly: GitHub Pages is case-sensitive even when this machine's disk is not.
	let dir = DIST;
	for (const part of p.split('/').filter(Boolean)) {
		if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) return false;
		dir = path.join(dir, part);
	}
	return true;
};
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const meta = (html, key) => attr(html, new RegExp(`<meta (?:property|name)="${key.replace(/[:]/g, '\\$&')}" content="([^"]*)"`, 'g'));

for (const file of walk(DIST)) {
	const html = fs.readFileSync(file, 'utf8');
	const url = urlFor(file);
	const err = (m) => errors.push(`${url}: ${m}`);

	const refresh = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/);
	if (refresh) {
		stats.redirects++;
		if (!existsInDist(refresh[1])) err(`redirects to missing ${refresh[1]}`);
		continue;
	}
	stats.pages++;
	if (url.endsWith('/404.html')) continue;

	const one = (label, values) => { if (values.length !== 1 || !values[0]?.trim()) err(`expected one ${label}, found ${values.length}`); return values[0]; };
	one('<title>', attr(html, /<title>([^<]*)<\/title>/g));
	const desc = one('meta description', meta(html, 'description'));
	if (desc && (desc.length < 50 || desc.length > 300)) warnings.push(`${url}: description is ${desc.length} chars`);
	const canonical = one('canonical', attr(html, /<link rel="canonical" href="([^"]*)"/g));
	if (canonical && canonical !== url) err(`canonical ${canonical} is not the page URL`);
	for (const k of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:site_name', 'twitter:card', 'twitter:image']) one(k, meta(html, k));
	if (meta(html, 'og:url')[0] !== canonical) err('og:url differs from canonical');
	const img = meta(html, 'og:image')[0];
	if (img && !existsInDist(img)) err(`og:image ${img} is missing`);

	const blocks = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
	if (!blocks.length) err('no JSON-LD');
	for (const block of blocks) {
		let data;
		try { data = JSON.parse(block); } catch (e) { err(`invalid JSON-LD: ${e.message}`); continue; }
		for (const node of data['@graph'] ?? [data]) {
			stats.types[node['@type']] = (stats.types[node['@type']] ?? 0) + 1;
			if (['BlogPosting', 'Article'].includes(node['@type'])) {
				for (const k of ['headline', 'image', 'datePublished', 'author']) if (!node[k]) err(`${node['@type']} has no ${k}`);
				for (const i of node.image ?? []) if (!existsInDist(i)) err(`schema image ${i} is missing`);
			}
			if (node['@type'] === 'BreadcrumbList') {
				node.itemListElement.forEach((li, i) => {
					if (li.item && !existsInDist(li.item)) err(`breadcrumb ${li.name} links to missing ${li.item}`);
					if (!li.item && i < node.itemListElement.length - 1) warnings.push(`${url}: breadcrumb "${li.name}" has no link`);
				});
			}
		}
	}
}

// Old URLs from the Jekyll site's sitemap must still answer (page or redirect).
const legacy = fs.readFileSync('scripts/legacy-urls.txt', 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
const missing = legacy.filter((u) => !existsInDist(u));
missing.forEach((u) => errors.push(`old URL no longer answers: ${u}`));

// The sitemap must only list real, indexable pages.
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
const listed = attr(sitemap, /<loc>([^<]+)<\/loc>/g);
for (const u of listed) {
	if (!existsInDist(u)) errors.push(`sitemap lists missing ${u}`);
	else {
		let p = decodeURIComponent(new URL(u).pathname); if (p.endsWith('/')) p += 'index.html';
		const h = fs.readFileSync(path.join(DIST, p), 'utf8');
		if (/<meta name="robots" content="noindex/.test(h)) errors.push(`sitemap lists noindex page ${u}`);
	}
}

console.log(`Pages: ${stats.pages}, redirect pages: ${stats.redirects}, sitemap URLs: ${listed.length}`);
console.log(`Old URLs checked: ${legacy.length}, missing: ${missing.length}`);
console.log('Schema types:', Object.entries(stats.types).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ` + warnings.slice(0, process.env.VERBOSE ? 1e9 : 15).join('\n  ') + (!process.env.VERBOSE && warnings.length > 15 ? `\n  ... and ${warnings.length - 15} more` : ''));
if (errors.length) {
	console.error(`\n${errors.length} error(s):\n  ` + errors.slice(0, 40).join('\n  ') + (errors.length > 40 ? `\n  ... and ${errors.length - 40} more` : ''));
	process.exit(1);
}
console.log('\nAll SEO checks passed.');
