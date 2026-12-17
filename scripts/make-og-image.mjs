// Builds the default social share image (public/static/img/og-default.png, 1200×630).
// Run with `node scripts/make-og-image.mjs` after changing the text or photo; the PNG is committed.
import sharp from 'sharp';

const W = 1200;
const H = 630;
const PHOTO = 300;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2d3035"/>
      <stop offset="1" stop-color="#1f2226"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="#4a7a32"/>
  <circle cx="${180 + PHOTO / 2}" cy="${H / 2}" r="${PHOTO / 2 + 10}" fill="#9fce7f"/>
  <text x="560" y="250" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="76" font-weight="700" fill="#ffffff">Joel Murphy</text>
  <text x="560" y="320" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="38" fill="#9fce7f">Senior IT and Digital Leader</text>
  <text x="560" y="390" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#c9ccd1">Enterprise applications · Integrations</text>
  <text x="560" y="432" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#c9ccd1">IT leadership · Software engineering</text>
  <text x="560" y="520" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="28" fill="#8a8f96">joel-murphy.co.uk</text>
</svg>`;

const mask = Buffer.from(`<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}"/></svg>`);
const photo = await sharp('public/static/img/joel-murphy.jpg')
	.resize(PHOTO, PHOTO)
	.composite([{ input: mask, blend: 'dest-in' }])
	.png()
	.toBuffer();

await sharp(Buffer.from(svg))
	.composite([{ input: photo, left: 180, top: (H - PHOTO) / 2 }])
	.png({ compressionLevel: 9 })
	.toFile('public/static/img/og-default.png');

console.log('Wrote public/static/img/og-default.png');
