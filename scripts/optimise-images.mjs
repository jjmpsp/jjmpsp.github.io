// Makes every image in public/ ready for the web. Run `npm run images` after adding photos.
// - Removes all metadata (camera details, dates, location, colour profiles, comments), after
//   turning each photo the right way up, since that turn is stored in the metadata.
// - Shrinks anything wider than 2000px, and re-compresses with the same format and file name,
//   so no page needs changing.
// - Puts a small "© Joel Murphy · joel-murphy.co.uk" mark in the corner of Joel's own travel
//   photos (the galleries in static/img/countries/<country>/ and static/img/travel/). The country
//   cover photos directly in static/img/countries/ are stock photos, so they are not marked.
// Each finished file's hash goes in image-manifest.json, so a second run leaves it alone and
// never marks a photo twice. `--dry-run` reports what would change without writing anything.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = 'public';
const MANIFEST = 'scripts/image-manifest.json';
const MAX_WIDTH = 2000;
const MARK = '© Joel Murphy · joel-murphy.co.uk';
const dryRun = process.argv.includes('--dry-run');

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const hash = (buf) => crypto.createHash('sha1').update(buf).digest('hex');
const isOwnPhoto = (rel) => /^static\/img\/(countries\/[^/]+|travel)\/[^/]+$/.test(rel) && /\.jpe?g$/i.test(rel);

function walk(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const p = path.join(dir, e.name);
		return e.isDirectory() ? walk(p) : /\.(jpe?g|png|gif|webp)$/i.test(e.name) ? [p] : [];
	});
}

function watermark(width, height) {
	const size = Math.max(13, Math.round(width * 0.02));
	const pad = Math.round(size * 0.9);
	const text = (dx, dy, fill, opacity) =>
		`<text x="${width - pad + dx}" y="${height - pad + dy}" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="${size}" font-weight="600" fill="${fill}" fill-opacity="${opacity}">${MARK}</text>`;
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${text(1, 1, '#000', 0.5)}${text(0, 0, '#fff', 0.85)}</svg>`);
}

async function process1(file) {
	const rel = path.relative(ROOT, file).split(path.sep).join('/');
	const input = fs.readFileSync(file);
	if (manifest[rel] === hash(input)) return null;

	const meta = await sharp(input).metadata();
	const animated = (meta.pages ?? 1) > 1;
	const hadMetadata = Boolean(meta.exif || meta.icc || meta.xmp || meta.iptc || meta.comments);
	const mark = isOwnPhoto(rel);

	let img = sharp(input, { animated }).rotate();
	if ((meta.width ?? 0) > MAX_WIDTH) img = img.resize({ width: MAX_WIDTH });
	if (mark) {
		const { data, info } = await img.toBuffer({ resolveWithObject: true });
		img = sharp(data).composite([{ input: watermark(info.width, info.height) }]);
	}
	switch (meta.format) {
		case 'jpeg': img = img.jpeg({ quality: 80, mozjpeg: true }); break;
		case 'png': img = img.png({ compressionLevel: 9, adaptiveFiltering: true }); break;
		case 'webp': img = img.webp({ quality: 80 }); break;
		case 'gif': img = img.gif({ effort: 10 }); break;
		default: return { rel, skipped: `unsupported format ${meta.format}` };
	}
	let output = await img.toBuffer();

	// Nothing to remove and no mark to add: keep whichever file is smaller.
	if (!mark && !hadMetadata && output.length >= input.length && (meta.width ?? 0) <= MAX_WIDTH) output = input;
	// A re-made GIF can come out much bigger; then keep the original frames and drop only its comment.
	if (meta.format === 'gif' && output.length > input.length * 1.1) output = stripGifComments(input);

	if (!dryRun) {
		if (output !== input) fs.writeFileSync(file, output);
		manifest[rel] = hash(output);
	}
	return { rel, before: input.length, after: output.length, mark, hadMetadata, changed: output !== input };
}

// GIF comments live in "comment extension" blocks (0x21 0xFE ... 0x00); cut them out byte by byte.
function stripGifComments(buf) {
	const out = [];
	let i = 0;
	// Header, screen descriptor and global colour table are copied as they are.
	const flags = buf[10];
	let head = 13 + (flags & 0x80 ? 3 * 2 ** ((flags & 7) + 1) : 0);
	out.push(buf.subarray(0, head));
	i = head;
	while (i < buf.length) {
		const b = buf[i];
		if (b === 0x3b) { out.push(buf.subarray(i, i + 1)); break; } // trailer
		if (b === 0x21) {
			const label = buf[i + 1];
			let j = i + 2;
			while (buf[j] !== 0) j += buf[j] + 1; // sub-blocks
			j += 1;
			if (label !== 0xfe) out.push(buf.subarray(i, j));
			i = j;
		} else if (b === 0x2c) {
			const f = buf[i + 9];
			let j = i + 10 + (f & 0x80 ? 3 * 2 ** ((f & 7) + 1) : 0);
			j += 1; // LZW minimum code size
			while (buf[j] !== 0) j += buf[j] + 1;
			j += 1;
			out.push(buf.subarray(i, j));
			i = j;
		} else {
			return buf; // not a layout we understand: leave the file alone
		}
	}
	return Buffer.concat(out);
}

const results = [];
for (const file of walk(ROOT)) {
	try {
		const r = await process1(file);
		if (r) results.push(r);
	} catch (e) {
		results.push({ rel: file, error: e.message });
	}
}
if (!dryRun) fs.writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, '\t') + '\n');

const kb = (n) => Math.round(n / 1024);
const before = results.reduce((s, r) => s + (r.before ?? 0), 0);
const after = results.reduce((s, r) => s + (r.after ?? 0), 0);
for (const r of results.filter((r) => r.error || r.skipped)) console.log('!', r.rel, r.error ?? r.skipped);
console.log(`${dryRun ? '[dry run] ' : ''}${results.length} images checked, ${results.filter((r) => r.changed).length} rewritten, ${results.filter((r) => r.mark).length} watermarked`);
console.log(`Size: ${kb(before)} KB -> ${kb(after)} KB`);
if (process.argv.includes('--verbose')) for (const r of results) console.log(`${kb(r.before ?? 0)} -> ${kb(r.after ?? 0)} KB ${r.mark ? '©' : ' '} ${r.rel}`);
