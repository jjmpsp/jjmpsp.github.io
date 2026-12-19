// Draws the 1200×630 share image (og:image) for a blog post: its title and tags next to a picture
// from the post or, if it has none, an icon for its topic. Served by
// src/pages/static/img/og/blog/[slug].jpg.ts, so new posts get a card without any extra step.
import fs from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';
import type { CollectionEntry } from 'astro:content';
import { PERSON, SITE } from '../config/site';
import { postImage } from './post-image';

export const CARD = { width: 1200, height: 630 };
export const cardUrl = (id: string) => `/static/img/og/blog/${id}.jpg`;
export const HERO = { width: 1440, height: 480 };
export const heroUrl = (id: string) => `/static/img/hero/blog/${id}.webp`;
export const thumbUrl = (id: string) => `/static/img/thumbs/blog/${id}.webp`;

const PANEL = { x: 770, y: 112, size: 360 };
const TEXT = { x: 70, width: 640 };

// Text is drawn as outlines so the cards look the same on any machine, whatever fonts it has.
const loadFont = (file: string) => {
	const data = fs.readFileSync(`node_modules/@fontsource/${file}`);
	return opentype.parse(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
};
const brand = loadFont('varela-round/files/varela-round-latin-400-normal.woff');
const body = loadFont('open-sans/files/open-sans-latin-400-normal.woff');
type Font = typeof brand;

const draw = (font: Font, text: string, x: number, y: number, size: number, fill: string) =>
	`<path fill="${fill}" d="${font.getPath(text, x, y, size).toPathData(1)}"/>`;

const wrap = (font: Font, text: string, size: number, width: number) => {
	const lines: string[] = [];
	for (const word of text.split(/\s+/)) {
		const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
		if (lines.length && font.getAdvanceWidth(longer, size) <= width) lines[lines.length - 1] = longer;
		else lines.push(word);
	}
	return lines;
};

/** The largest size at which the title fits the space beside the picture. */
const fitTitle = (title: string) => {
	for (let size = 66; ; size -= 2) {
		const lines = wrap(brand, title, size, TEXT.width);
		const fits = lines.length * size * 1.2 <= 330 && lines.every((l) => brand.getAdvanceWidth(l, size) <= TEXT.width);
		if (fits || size <= 34) return { size, lines };
	}
};

// Line icons on a 24×24 grid.
const icons = {
	code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M13.5 4l-3 16"/>',
	box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
	network: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="3.5" r="1.8"/><circle cx="4.5" cy="18" r="1.8"/><circle cx="19.5" cy="18" r="1.8"/><path d="M12 5.3V9M9.5 13.8L6 16.8M14.5 13.8l3.5 3"/>',
	database: '<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8"/>',
	shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5"/>',
	cloud: '<path d="M7 18.5a4.7 4.7 0 0 1-.6-9.3A6 6 0 0 1 18 9a4.8 4.8 0 0 1-.6 9.5z"/>',
	branch: '<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3.8-11.2 6.8"/>',
	terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M6.5 9l3 3-3 3M12.5 15h5"/>',
	book: '<path d="M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',
	gauge: '<path d="M4.5 18.5a9.5 9.5 0 1 1 15 0M12 14l4.5-5.5"/><circle cx="12" cy="14" r="1.4"/>',
	robot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 16.5h6M1.8 13v3M22.2 13v3"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="12.5" r=".8"/><circle cx="15" cy="12.5" r=".8"/>',
	globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c6 6 6 13 0 19M12 2.5c-6 6-6 13 0 19"/>',
	parts: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/>',
	swap: '<path d="M3 8h17l-4.5-4.5M21 16H4l4.5 4.5"/>',
	scales: '<path d="M12 3v18M7.5 21h9M4 6.5l8-1.5 8 1.5M4 6.5L1.5 14h5zM20 6.5L17.5 14h5zM1.5 14a2.5 2.5 0 0 0 5 0M17.5 14a2.5 2.5 0 0 0 5 0"/>',
	headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M20 18c0 2-2 3-5 3"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/>',
	browser: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 9h19M5.5 6.5h.01M8 6.5h.01M10.5 6.5h.01"/>',
	bug: '<path d="M8 9a4 4 0 0 1 8 0M7 10h10v5a5 5 0 0 1-10 0zM12 10v10M7 12.5H3M17 12.5h4M7.5 17L4 19.5M16.5 17l3.5 2.5M8.5 5.5L6.5 3.5M15.5 5.5l2-2"/>',
	bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
	layers: '<path d="M12 3l9.5 5-9.5 5-9.5-5zM2.5 12l9.5 5 9.5-5M2.5 16l9.5 5 9.5-5"/>',
	cap: '<path d="M1.5 9.5L12 4.5l10.5 5L12 14.5zM6 12v5c3 2.5 9 2.5 12 0v-5M22.5 9.5V16"/>',
	loop: '<path d="M20 11a8 8 0 0 0-14.5-3.5L3.5 10M3.5 4.5V10H9M4 13a8 8 0 0 0 14.5 3.5l2-2.5M20.5 19.5V14H15"/>',
	tag: '<path d="M3 3h9l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
	target: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
	phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 18.5h3"/>',
	pin: '<path d="M12 21.5c-4-4.5-7-8-7-11.5a7 7 0 0 1 14 0c0 3.5-3 7-7 11.5z"/><circle cx="12" cy="10" r="2.5"/>',
	smile: '<circle cx="12" cy="12" r="9.5"/><path d="M7.5 14c2 3.5 7 3.5 9 0M9 9h.01M15 9h.01"/>',
	person: '<circle cx="12" cy="4.5" r="2"/><path d="M4.5 9l5.5 1.300h4L19.5 9M10 10.300V15l-2 6.5M14 10.300V15l2 6.5M10 15h4"/>',
	pencil: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4"/>',
};

// First match wins, tried on the title and then on the tags.
const topics: [RegExp, keyof typeof icons][] = [
	[/\bvs\b|versus|faster than/i, 'scales'],
	[/\bAI\b|puppeteer|playwright/i, 'robot'],
	[/hooks/i, 'loop'],
	[/snapchat|mobile/i, 'phone'],
	[/cardiff|travel/i, 'pin'],
	[/migrat|goodbye|switching|ditched/i, 'swap'],
	[/kubernetes|reverse proxy/i, 'network'],
	[/docker|container|webpack|coffeescript/i, 'box'],
	[/sql|database/i, 'database'],
	[/gdpr|privacy/i, 'shield'],
	[/debug|error/i, 'bug'],
	[/scrap/i, 'globe'],
	[/serverless/i, 'bolt'],
	[/terraform|cloud|aws|azure/i, 'cloud'],
	[/\bgit\b|github|open source/i, 'branch'],
	[/powershell|command line/i, 'terminal'],
	[/load faster|performance|scale to/i, 'gauge'],
	[/service desk|itil/i, 'headset'],
	[/asset/i, 'tag'],
	[/scope|project management/i, 'target'],
	[/wiki|reading|book|documentation/i, 'book'],
	[/feedback|two-way/i, 'loop'],
	[/computer science|started|education|worth learning/i, 'cap'],
	[/components|marionette|plugins|dashboard/i, 'parts'],
	[/jekyll|vue|chrome|website/i, 'browser'],
	[/architecture|framework/i, 'layers'],
	[/php|javascript|typescript|python|software/i, 'code'],
	[/security/i, 'shield'],
	[/mentoring/i, 'cap'],
	[/emoji/i, 'smile'],
	[/accessibility/i, 'person'],
	[/automation/i, 'bolt'],
];

const panelBackground = `<rect width="${PANEL.size}" height="${PANEL.size}" rx="28" fill="#343a40"/>`;
const svg = (content: string, w: number, h: number) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${content}</svg>`);

/** "Q4 2025" with a bar per quarter, for the learning objectives posts. Fills a panel-sized square. */
function quarterArt(post: CollectionEntry<'blog'>) {
	const [, q, year] = post.data.title.match(/Quarter (\d) of (\d{4})/) ?? [];
	if (!q) return undefined;
	const centred = (text: string, y: number, s: number, fill: string) => draw(brand, text, (PANEL.size - brand.getAdvanceWidth(text, s)) / 2, y, s, fill);
	const bars = [1, 2, 3, 4].map((n) => `<rect x="${52 + (n - 1) * 66}" y="290" width="58" height="12" rx="6" fill="${n <= Number(q) ? '#9fce7f' : '#525c64'}"/>`);
	return centred(`Q${q}`, 165, 140, '#9fce7f') + centred(year, 252, 56, '#ffffff') + bars.join('');
}

const topicIcon = (post: CollectionEntry<'blog'>) => {
	const match = (text: string) => topics.find(([re]) => re.test(text))?.[1];
	return icons[match(post.data.title) ?? match((post.data.tags ?? []).join(' ')) ?? 'pencil'];
};
const placeIcon = (icon: string, x: number, y: number, scale: number, attrs = '') =>
	`<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="#9fce7f" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${icon}</g>`;

/** The post's topic icon in the middle of a panel-sized square. */
const iconArt = (post: CollectionEntry<'blog'>) => placeIcon(topicIcon(post), (PANEL.size - 216) / 2, (PANEL.size - 216) / 2, 9);

/** The square on the right: the post's own picture, its quarter (learning goals) or a topic icon. */
async function panel(post: CollectionEntry<'blog'>) {
	const { size } = PANEL;
	const picture = postImage(post);
	if (picture?.startsWith('/')) {
		const source = sharp(`public${decodeURI(picture)}`).rotate();
		const { width = 1, height = 1, hasAlpha, format } = await source.metadata();
		// Photos fill the square; logos, screenshots and wide or tall pictures are shown whole.
		const whole = format === 'png' || width / height > 2 || height / width > 1.25;
		const inner = whole ? size - 40 : size;
		const background = hasAlpha ? '#fff' : '#343a40';
		const image = await source.flatten({ background }).resize(inner, inner, { fit: whole ? 'contain' : 'cover', background }).toBuffer();
		const corners = svg(`<rect width="${size}" height="${size}" rx="28"/>`, size, size);
		const square = await sharp({ create: { width: size, height: size, channels: 4, background } })
			.composite([{ input: image }]).png().toBuffer();
		return sharp(square).composite([{ input: corners, blend: 'dest-in' }]).png().toBuffer();
	}
	return sharp(svg(panelBackground + (quarterArt(post) ?? iconArt(post)), size, size)).png().toBuffer();
}
/** The picture on its own, for lists of posts (src/pages/static/img/thumbs/blog/[slug].webp.ts). */
export const postThumb = async (post: CollectionEntry<'blog'>) => sharp(await panel(post)).webp({ quality: 85 }).toBuffer();

/**
 * The wide banner at the top of a post (src/pages/static/img/hero/blog/[slug].webp.ts). It has no
 * title, which is the heading right below it, and no picture from the post, which would show twice.
 */
export async function postHero(post: CollectionEntry<'blog'>) {
	const [w, h] = [1200, 400];
	// Faint icons around the artwork, in a different arrangement for each post.
	let seed = [...post.id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
	const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
	const pattern = [0, 190, 800, 990].flatMap((x) => [0, 200].map((y) => {
		const scale = 3 + random() * 3;
		const tilt = Math.round(random() * 50 - 25);
		return `<g transform="rotate(${tilt} ${x + 105} ${y + 100})">${placeIcon(topicIcon(post), x + 20 + random() * 50, y + 15 + random() * 50, scale, `opacity="${(0.1 + random() * 0.12).toFixed(2)}"`)}</g>`;
	}));
	const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="${HERO.width}" height="${HERO.height}" viewBox="0 0 ${w} ${h}">
		<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#343a40"/><stop offset="1" stop-color="#1f2226"/></linearGradient></defs>
		<rect width="${w}" height="${h}" fill="url(#bg)"/>
		${pattern.join('')}
		<g transform="translate(${(w - PANEL.size) / 2} ${(h - PANEL.size) / 2 - 4})">${quarterArt(post) ?? iconArt(post)}</g>
		<rect y="${h - 8}" width="${w}" height="8" fill="#4a7a32"/>
	</svg>`;
	return sharp(Buffer.from(banner)).webp({ quality: 85 }).toBuffer();
}

const AVATAR = 64;
const avatar = sharp(`public${PERSON.image}`)
	.resize(AVATAR, AVATAR)
	.composite([{ input: svg(`<circle cx="${AVATAR / 2}" cy="${AVATAR / 2}" r="${AVATAR / 2}"/>`, AVATAR, AVATAR), blend: 'dest-in' }])
	.png()
	.toBuffer();

export async function shareCard(post: CollectionEntry<'blog'>) {
	const { width, height } = CARD;
	const { size, lines } = fitTitle(post.data.title.trim());
	const lineHeight = size * 1.2;

	const tags: string[] = [];
	for (const tag of post.data.tags ?? []) {
		if (body.getAdvanceWidth([...tags, tag].join('  ·  '), 28) > TEXT.width) break;
		tags.push(tag);
	}

	// Title and tags are centred as one block above the name.
	const top = 292 - (lines.length * lineHeight + 50) / 2;
	const text = lines.map((line, i) => draw(brand, line, TEXT.x, top + size * 0.85 + i * lineHeight, size, '#ffffff'));
	const background = svg(`
		<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d3035"/><stop offset="1" stop-color="#1f2226"/></linearGradient></defs>
		<rect width="${width}" height="${height}" fill="url(#bg)"/>
		<rect y="${height - 14}" width="${width}" height="14" fill="#4a7a32"/>
		${text.join('')}
		${draw(body, tags.join('  ·  '), TEXT.x, top + lines.length * lineHeight + 42, 28, '#9fce7f')}
		${draw(brand, PERSON.name, TEXT.x + AVATAR + 20, 547, 30, '#ffffff')}
		${draw(body, new URL(SITE.url).host, TEXT.x + AVATAR + 20, 577, 22, '#a5adb8')}`, width, height);

	return sharp(background)
		.composite([
			{ input: await panel(post), left: PANEL.x, top: PANEL.y },
			{ input: await avatar, left: TEXT.x, top: 520 },
		])
		.jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true })
		.toBuffer();
}
