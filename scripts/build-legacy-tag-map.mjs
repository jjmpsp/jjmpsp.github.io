// One-off: works out where each old Jekyll tag URL (/tag/<name>/) should now point, using the
// tags of the old posts (git history, commit 2d805427) and the posts and tag pages in dist/.
// Writes src/data/legacy-tag-redirects.json. Run after `npm run build`:
//   node scripts/build-legacy-tag-map.mjs
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { slugifyTag } from '../src/utils/urls.ts';

const OLD = '2d805427';
const git = (cmd) => execSync(`git ${cmd}`, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

// Old collection folder -> function giving the page's URL on the new site.
const newUrl = {
	_blogposts: (n) => `/blog/${n}.html`,
	_projects: (n) => `/projects/${n}.html`,
	_portfolio: (n) => `/portfolio/${n}.html`,
	_product_reviews: (n) => `/product-reviews/${n}.html`,
	_money_savings: (n) => `/money-saving/${n}.html`,
	_resources: (n) => `/resources/${n}.html`,
	_tutorials: (n) => `/blog/2019-11-13-${n}.html`,
	_travel_europe: (n) => (n === 'israel' ? '/travel/asia/israel.html' : `/travel/europe/${n}.html`),
	_travel_africa: (n) => `/travel/africa/${n}.html`,
	_travel_guides: () => '/travel.html', // the guides are drafts in the new site
};

const exists = (url) => fs.existsSync(path.join('dist', url));

// Old tag name (lower-case, as in the old URLs) -> new URLs of the pages that carried it.
const pagesByTag = new Map();
for (const file of git(`ls-tree -r --name-only ${OLD} -- _collections`).trim().split('\n')) {
	const [, folder, name] = file.match(/^_collections\/([^/]+)\/(.+)\.md$/) ?? [];
	if (!newUrl[folder]) continue;
	const front = git(`show ${OLD}:"${file}"`).split(/^---$/m)[1] ?? '';
	const tags = [...front.matchAll(/^\s*-\s*(.+?)\s*$/gm)].map((m) => m[1].replace(/^["']|["']$/g, ''));
	const inline = front.match(/^tags:\s*\[(.*)\]/m)?.[1].split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')) ?? [];
	const url = newUrl[folder](name);
	if (!exists(url)) continue;
	for (const tag of [...tags, ...inline].filter(Boolean)) {
		const key = tag.toLowerCase();
		if (!pagesByTag.has(key)) pagesByTag.set(key, new Set());
		pagesByTag.get(key).add(url);
	}
}

const legacy = JSON.parse(fs.readFileSync('src/data/legacy-tag-urls.json', 'utf8'));
const out = {};
const why = { tagPage: 0, onlyPage: 0, section: 0, index: 0 };
for (const encoded of legacy) {
	const name = decodeURIComponent(encoded).replace(/\/page\/\d+$/, '');
	const tagPage = `/tags/${slugifyTag(name)}.html`;
	const pages = [...(pagesByTag.get(name) ?? [])];
	let target;
	if (exists(tagPage)) { target = tagPage; why.tagPage++; }
	else if (pages.length === 1) { target = pages[0]; why.onlyPage++; }
	// Several pages carried the tag: prefer the one whose address contains the tag's words.
	else if (pages.filter((p) => name.split(/\s+/).every((w) => p.includes(w))).length === 1) {
		target = pages.find((p) => name.split(/\s+/).every((w) => p.includes(w))); why.onlyPage++;
	}
	else if (pages.length > 1 && new Set(pages.map((p) => p.split('/')[1])).size === 1) {
		const section = pages[0].split('/')[1];
		target = exists(`/${section}.html`) ? `/${section}.html` : '/tags.html';
		why[target === '/tags.html' ? 'index' : 'section']++;
	} else { target = '/tags.html'; why.index++; }
	out[`/tag/${encoded}/`] = target;
}
fs.writeFileSync('src/data/legacy-tag-redirects.json', JSON.stringify(out, null, 1) + '\n');
console.log('tag URLs:', legacy.length, why);
