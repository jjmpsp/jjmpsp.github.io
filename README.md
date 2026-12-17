# joel-murphy.co.uk

Source for [joel-murphy.co.uk](https://joel-murphy.co.uk), the personal website of Joel Murphy.
Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Commands

| Command           | What it does                                   |
| :---------------- | :--------------------------------------------- |
| `npm install`     | Install dependencies                           |
| `npm run dev`     | Start the dev server at `http://localhost:4321` |
| `npm run build`   | Build the site to `./dist/`                     |
| `npm run preview` | Serve the built site locally                    |

## Where things live

```text
src/
├── content/          Markdown content, one folder per collection
│   ├── blog/         Blog posts: YYYY-MM-DD-slug.md (needs a `date`)
│   ├── projects/     Side projects            -> /projects/<slug>.html
│   ├── portfolio/    Client & employer work   -> /portfolio/<slug>.html
│   ├── travel/       Countries visited (africa/, europe/) and guides/
│   ├── money_savings/, product_reviews/, resources/
│   └── config.ts     Frontmatter schema for every collection
├── pages/            Routes (index pages, [...slug] pages, search, sitemap, 404, rss.xml)
├── layouts/          BaseLayout (page shell, AdSense, meta), BlogPost, Page
├── components/       Navigation, Sidebar, Footer, tags, archive, cards
├── utils/            URL helpers, tag grouping, travel helpers, search/sitemap index
└── styles/global.css Tailwind theme + styles for legacy HTML inside posts
public/               Static files served as-is (images in /static, favicons, .nojekyll)
```

Frontmatter that every collection accepts: `title`, `description`, `date`, `updated`,
`tags`, `heroImage`, `archived`, and `draft`. **`draft: true` keeps a page out of the build**,
which is how the unwritten travel guides are hidden.

## URLs

The site is built with `build.format: 'file'`, so every page is `/path/name.html`. This keeps the
URLs the old Jekyll site used. Link to pages with the `.html` extension (`pageUrl()` in
`src/utils/urls.ts` does this). Redirects for old addresses are in `astro.config.mjs`.

## SEO and structured data

`BaseLayout` writes the title, description, canonical, Open Graph and X tags, and one JSON-LD
graph on every page (WebSite + Person, plus the page's own node). Pages pass extra props:
`type="article"` with dates and tags, `image` for the share image, `pageType` (e.g.
`CollectionPage`), `schema` for a custom node, and `noindex`. Builders live in
`src/utils/schema.ts`; the facts about Joel (job title, employer, profiles) in `src/config/site.ts`.
Blog posts are `BlogPosting`, the homepage is a `ProfilePage`, and breadcrumbs add a `BreadcrumbList`.

The default share image is `public/static/img/og-default.png`; rebuild it with `npm run og-image`.
A post uses its `heroImage`, or else the first image in its body.

`npm run check:seo` checks the built `dist/` folder: tags and JSON-LD on every page, that share
images and redirect targets exist (case-sensitively, as on GitHub Pages), and that every URL in
the old Jekyll sitemap (`scripts/legacy-urls.txt`) still answers. The deploy workflow runs it
after the build and stops if it fails.

## Deploying

Pushing to `gh-pages` runs `.github/workflows/deploy.yml`, which builds the site and force-pushes
`dist/` to the `master` branch. GitHub Pages serves `master` at joel-murphy.co.uk (the workflow
writes the `CNAME` file). Don't commit to `master` by hand: each deploy replaces it.

## Ads

Ads are set up in `src/config/ads.ts`. They are only live when the site is built with
`PUBLIC_ADS_MODE=live`, which the deploy workflow sets. In every other build (`npm run dev`,
a local `npm run build`) the AdSense script is not loaded and each ad slot shows a yellow
"Test ad" banner instead.

In the live build the AdSense script enables auto ads on every page that allows ads. Fixed placements:
`sidebar` (below the profile and role boxes), `sidebarSticky` (desktop only), `midArticle` (moved into
the middle of posts over 700 words), `inArticle` (end of every post), `listing` (blog and tag lists) and
`travel` (travel pages with 150+ words). Each shows once it has an ad unit ID in `AD_SLOTS`; `default`
fills any placement left empty, so one responsive display unit switches them all on.

AdSense policy rules followed here: no ads on the 404, search, contact, sitemap or tag index pages
(`ads={false}` on `BaseLayout`); ads are labelled "Advertisement" and kept away from buttons and the
pagination; `public/ads.txt` names the publisher ID; the cookie policy has the required Google
advertising disclosure. Consent for UK/EEA visitors comes from Google's own consent message, which is
switched on in AdSense (Privacy & messaging), not in this code.

To see the live markup locally: `$env:PUBLIC_ADS_MODE="live"; npm run build` (PowerShell).

## Contact form

The contact page has a form instead of a published email address. GitHub Pages can't send
email, so the form posts to a small Cloudflare Worker in [`worker/`](worker/), which checks
the message and emails it on through [Resend](https://resend.com). The destination address
is a Worker secret, so it never appears in the site or in this repository.

Until `PUBLIC_CONTACT_ENDPOINT` is set, the form runs in **test mode**: it shows a dashed
notice and only pretends to send. Setup is in [worker/README.md](worker/README.md).
