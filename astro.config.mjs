// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { redirects } from './src/data/redirects.mjs';

const SITE = 'https://joel-murphy.co.uk';

// REDIRECTS=http: the host reads dist/_redirects and sends real 301s (Cloudflare Pages, Netlify),
// so the HTML redirect pages are left out. Otherwise (GitHub Pages) both are written.
const HTTP_REDIRECTS = process.env.REDIRECTS === 'http';

/** @param {string} to */
const redirectPage = (to) =>
  `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Redirecting to: ${to}</title><meta http-equiv="refresh" content="0;url=${to}"><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"></head><body><a href="${to}">Redirecting to ${to}</a></body></html>`;

function legacyRedirects() {
  return {
    name: 'legacy-redirects',
    hooks: {
      'astro:build:done': (/** @type {{ dir: URL }} */ { dir }) => {
        const out = fileURLToPath(dir);
        const rules = [];
        for (const [from, to] of Object.entries(redirects)) {
          if (!fs.existsSync(path.join(out, to))) throw new Error(`Redirect ${from} -> ${to}: target page does not exist`);
          // Folder URLs answer with and without the trailing slash; .html URLs also without it.
          const variants = from.endsWith('/') ? [from, from.slice(0, -1)] : [from, from.replace(/\.html$/, '')];
          for (const v of new Set(variants)) rules.push(`${v} ${to} 301`);
          if (!HTTP_REDIRECTS) {
            const file = path.join(out, decodeURIComponent(from.endsWith('/') ? `${from}index.html` : from));
            if (fs.existsSync(file) && !fs.readFileSync(file, 'utf8').includes('http-equiv="refresh"')) {
              throw new Error(`Redirect ${from} would overwrite a real page`);
            }
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, redirectPage(to));
          }
        }
        fs.writeFileSync(path.join(out, '_redirects'), `# Permanent redirects from the old site's URLs. Generated from src/data/redirects.mjs.\n${rules.join('\n')}\n`);

        // The old site's sitemap lived at /sitemap.xml, which is what Search Console knows about:
        // serve the full list of pages there too.
        fs.copyFileSync(path.join(out, 'sitemap-0.xml'), path.join(out, 'sitemap.xml'));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE,

  // Astro 7 changed the default to 'jsx', which drops the spaces between inline elements.
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
    // Vite 8 minifies CSS with Lightning CSS; keep the prefixes these browsers still need.
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },

  integrations: [
    sitemap({
      // Pages are written as /path/name.html, so list them that way.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== '/' && !url.pathname.endsWith('.html')) {
          url.pathname = (url.pathname.endsWith('/') ? url.pathname.slice(0, -1) : url.pathname) + '.html';
        }
        item.url = url.href;
        // Entries of the content collections get a lastmod from their front matter (updated, else date).
        const md = url.pathname.match(/^\/(.+)\.html$/)?.[1];
        const file = md && [`src/content/${md}.md`, `src/content/${md.replace(/^money-saving\//, 'money_savings/').replace(/^product-reviews\//, 'product_reviews/')}.md`].find((f) => fs.existsSync(f));
        if (file) {
          const front = fs.readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
          const date = front.match(/^updated:\s*['"]?([0-9-]{10})/m)?.[1] ?? front.match(/^date:\s*['"]?([0-9-]{10})/m)?.[1];
          if (date && !Number.isNaN(Date.parse(date))) item.lastmod = new Date(date).toISOString();
        }
        return item;
      },
      // Keep pages marked noindex (404, search) out of the sitemap.
      filter: (page) => !['/404', '/search'].some((p) => new URL(page).pathname.startsWith(p)),
    }),
    legacyRedirects(),
  ],

  build: {
    format: 'file'
  },
});