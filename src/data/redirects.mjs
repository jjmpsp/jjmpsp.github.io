// Every old URL and the page it now lives at. This one list feeds both kinds of redirect the
// build writes (see astro.config.mjs):
//  - dist/_redirects: real HTTP 301s, for hosts that read it (Cloudflare Pages, Netlify)
//  - small HTML pages that redirect instantly, for GitHub Pages, which can't send 301s
// Keys are paths as browsers request them (percent-encoded); a key ending in "/" is an old folder URL.
import legacyTagRedirects from './legacy-tag-redirects.json' with { type: 'json' };

const tutorial = (name) => [`/tutorials/${name}.html`, `/blog/2019-11-13-${name}.html`];

export const redirects = {
	// Old Jekyll folder pages and pagination
	'/blog/': '/blog.html',
	'/blog/page/2/': '/blog/2.html',
	'/blog/page/3/': '/blog/3.html',
	'/blog/page/4/': '/blog/4.html',
	'/blog/page/5/': '/blog/5.html',
	'/blog/page/6/': '/blog/6.html',
	'/blog/page/7/': '/blog/7.html',
	'/money-saving/': '/money-saving.html',
	'/portfolio/': '/portfolio.html',
	'/product-reviews/': '/product-reviews.html',
	'/projects/': '/projects.html',
	'/travel/': '/travel.html',
	// Topic pages renamed for British spelling.
	'/tags/humor.html': '/tags/humour.html',
	'/tags/optimization.html': '/tags/optimisation.html',
	// The "web" topic was folded into "Web Development".
	'/tags/web.html': '/tags/web-development.html',
	// The Belgium page was published with a misspelt address.
	'/travel/europe/belguim.html': '/travel/europe/belgium.html',
	'/tag/': '/tags.html',
	// The old talks page only ever held placeholder text; the conference posts are the closest match.
	'/talks-presentations/': '/tags/conferences.html',

	// Tutorials became blog posts
	'/tutorials/': '/blog.html',
	'/tutorials/page/2/': '/blog.html',
	'/tutorials.html': '/blog.html',
	...Object.fromEntries(
		[
			'how-to-avoid-scope-creep-in-it-projects',
			'how-to-create-docker-containers-for-windows',
			'how-to-create-multiple-environments-for-github-pages',
			'how-to-get-started-with-software-development',
			'how-to-install-mssql-drivers-on-windows-apache-php',
			'how-to-make-a-website-load-faster-in-2019',
		].map(tutorial),
	),

	// Renamed sections
	'/money-saving-guides.html': '/money-saving.html',
	'/money-saving-guides/how-to-find-products-cheap-on-amazon.html': '/money-saving/how-to-find-products-cheap-on-amazon.html',
	'/money-saving-guides/making-the-most-out-of-student-discounts.html': '/money-saving/making-the-most-out-of-student-discounts.html',
	'/travel/europe/israel.html': '/travel/asia/israel.html',

	// The travel guides are unpublished drafts, so their readers go to the travel page.
	'/travel-guides.html': '/travel.html',
	'/travel-guides/best-e-readers-for-travelling.html': '/travel.html',
	'/travel-guides/how-to-find-cheap-flights-from-uk-airports.html': '/travel.html',
	'/travel-guides/how-to-find-cheap-flights-to-from-uk-airports.html': '/travel.html',
	'/travel-guides/how-to-plan-an-interrail-trip-around-europe.html': '/travel.html',
	'/travel-guides/package-holidays-are-they-worth-it.html': '/travel.html',
	'/travel-guides/top-tips-for-travelling-on-hand-luggage.html': '/travel.html',
	'/travel-guides/why-you-need-a-currency-card-for-your-travels.html': '/travel.html',

	// Old tag pages (/tag/<name>/ and their /page/N/): to the matching tag page, or the one page
	// that carried the tag. Made by scripts/build-legacy-tag-map.mjs from the old posts' tags.
	...legacyTagRedirects,
};
