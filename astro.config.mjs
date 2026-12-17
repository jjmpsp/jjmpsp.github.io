// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import legacyTagUrls from './src/data/legacy-tag-urls.json' with { type: 'json' };
import { slugifyTag } from './src/utils/urls.ts';

const SITE = 'https://joel-murphy.co.uk';

// Old Jekyll URLs that were folders (e.g. /blog/page/2/). With build.format
// "file" Astro cannot output index.html files, so write small redirect pages.
const legacyFolderRedirects = {
  'blog': '/blog.html',
  'blog/page/2': '/blog/2.html',
  'blog/page/3': '/blog/3.html',
  'blog/page/4': '/blog/4.html',
  'blog/page/5': '/blog/5.html',
  'blog/page/6': '/blog/6.html',
  'blog/page/7': '/blog/7.html',
  'tutorials': '/blog.html',
  'tutorials/page/2': '/blog.html',
  'money-saving': '/money-saving.html',
  'portfolio': '/portfolio.html',
  'product-reviews': '/product-reviews.html',
  'projects': '/projects.html',
  'travel': '/travel.html',
  'talks-presentations': '/blog.html',
};

const redirectPage = (to) =>
  `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Redirecting to: ${to}</title><meta http-equiv="refresh" content="0;url=${to}"><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"></head><body><a href="${to}">Redirecting to ${to}</a></body></html>`;

function legacyRedirects() {
  return {
    name: 'legacy-folder-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        const write = (from, to) => {
          const file = path.join(out, from, 'index.html');
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, redirectPage(to));
        };
        for (const [from, to] of Object.entries(legacyFolderRedirects)) write(from, to);

        // Old Jekyll tag pages: /tag/<name>/ and /tag/<name>/page/N/ -> /tags/<slug>.html,
        // or the tag index when that tag no longer exists. The list comes from the old sitemap.
        for (const encoded of legacyTagUrls) {
          const name = decodeURIComponent(encoded).replace(/\/page\/\d+$/, '');
          const target = `/tags/${slugifyTag(name)}.html`;
          write(path.join('tag', decodeURIComponent(encoded)), fs.existsSync(path.join(out, target)) ? target : '/tags.html');
        }
        write('tag', '/tags.html');

        // The old site's sitemap lived at /sitemap.xml and is what Search Console knows about.
        fs.copyFileSync(path.join(out, 'sitemap-index.xml'), path.join(out, 'sitemap.xml'));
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
  // Old URLs from the Jekyll site. With build.format "file", a key like
  // "/tutorials/foo" is written to /tutorials/foo.html.
  redirects: {
    "/tutorials/how-to-avoid-scope-creep-in-it-projects": "/blog/2019-11-13-how-to-avoid-scope-creep-in-it-projects.html",
    "/tutorials/how-to-create-docker-containers-for-windows": "/blog/2019-11-13-how-to-create-docker-containers-for-windows.html",
    "/tutorials/how-to-create-multiple-environments-for-github-pages": "/blog/2019-11-13-how-to-create-multiple-environments-for-github-pages.html",
    "/tutorials/how-to-get-started-with-software-development": "/blog/2019-11-13-how-to-get-started-with-software-development.html",
    "/tutorials/how-to-install-mssql-drivers-on-windows-apache-php": "/blog/2019-11-13-how-to-install-mssql-drivers-on-windows-apache-php.html",
    "/tutorials/how-to-make-a-website-load-faster-in-2019": "/blog/2019-11-13-how-to-make-a-website-load-faster-in-2019.html",
    "/tutorials": "/blog.html",
    "/travel-guides": "/travel.html",
    "/money-saving-guides": "/money-saving.html",
    "/travel/europe/israel": "/travel/asia/israel.html",
    "/money-saving-guides/how-to-find-products-cheap-on-amazon": "/money-saving/how-to-find-products-cheap-on-amazon.html",
    "/money-saving-guides/making-the-most-out-of-student-discounts": "/money-saving/making-the-most-out-of-student-discounts.html",
    // The travel guides are drafts in this version of the site, so send their readers to the travel page.
    "/travel-guides/best-e-readers-for-travelling": "/travel.html",
    "/travel-guides/how-to-find-cheap-flights-from-uk-airports": "/travel.html",
    "/travel-guides/how-to-find-cheap-flights-to-from-uk-airports": "/travel.html",
    "/travel-guides/how-to-plan-an-interrail-trip-around-europe": "/travel.html",
    "/travel-guides/package-holidays-are-they-worth-it": "/travel.html",
    "/travel-guides/top-tips-for-travelling-on-hand-luggage": "/travel.html",
    "/travel-guides/why-you-need-a-currency-card-for-your-travels": "/travel.html",
  }
});