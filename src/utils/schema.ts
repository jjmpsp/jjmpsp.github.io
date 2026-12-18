// schema.org JSON-LD builders. Every page gets the WebSite and Person nodes (see BaseLayout);
// pages add their own node (BlogPosting, ProfilePage, CollectionPage, ...) that points at them by @id.
import { SITE, PERSON } from '../config/site';

export type JsonLd = Record<string, unknown>;

export const abs = (path: string) => new URL(path, SITE.url).href;

export const ids = {
	website: `${SITE.url}/#website`,
	person: `${SITE.url}/#person`,
};

export function websiteNode(): JsonLd {
	return {
		'@type': 'WebSite',
		'@id': ids.website,
		url: `${SITE.url}/`,
		name: SITE.name,
		description: SITE.description,
		inLanguage: SITE.language,
		publisher: { '@id': ids.person },
		potentialAction: {
			'@type': 'SearchAction',
			target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/search.html?q={search_term_string}` },
			'query-input': 'required name=search_term_string',
		},
	};
}

export function personNode(): JsonLd {
	return {
		'@type': 'Person',
		'@id': ids.person,
		name: PERSON.name,
		givenName: PERSON.givenName,
		familyName: PERSON.familyName,
		url: `${SITE.url}/`,
		image: { '@type': 'ImageObject', url: abs(PERSON.image), width: 705, height: 705 },
		description: PERSON.description,
		jobTitle: PERSON.jobTitle,
		worksFor: PERSON.worksFor.map((o) => ({ '@type': 'Organization', ...o })),
		alumniOf: [
			{ '@type': 'CollegeOrUniversity', ...PERSON.alumniOf },
			...PERSON.previousEmployers.map((o) => ({ '@type': 'Organization', ...o })),
		],
		address: {
			'@type': 'PostalAddress',
			addressLocality: PERSON.locality,
			addressRegion: PERSON.region,
			addressCountry: PERSON.country,
		},
		knowsAbout: PERSON.knowsAbout,
		sameAs: PERSON.sameAs,
	};
}

interface ArticleInput {
	type?: 'BlogPosting' | 'Article' | 'CreativeWork';
	url: string;
	title: string;
	description?: string | null;
	image: string;
	published?: Date;
	modified?: Date;
	tags?: string[];
	wordCount?: number;
	section?: string;
}

export function articleNode(a: ArticleInput): JsonLd {
	return {
		'@type': a.type ?? 'BlogPosting',
		'@id': `${a.url}#article`,
		mainEntityOfPage: { '@type': 'WebPage', '@id': a.url },
		url: a.url,
		headline: a.title.slice(0, 110),
		...(a.description ? { description: a.description } : {}),
		image: [abs(a.image)],
		...(a.published ? { datePublished: a.published.toISOString() } : {}),
		...(a.published || a.modified ? { dateModified: (a.modified ?? a.published)!.toISOString() } : {}),
		author: { '@type': 'Person', '@id': ids.person, name: PERSON.name, url: `${SITE.url}/about.html` },
		publisher: { '@id': ids.person },
		isPartOf: { '@id': ids.website },
		inLanguage: SITE.language,
		...(a.section ? { articleSection: a.section } : {}),
		...(a.tags?.length ? { keywords: a.tags.join(', ') } : {}),
		...(a.wordCount ? { wordCount: a.wordCount } : {}),
	};
}

/** A plain page node; `type` can be ProfilePage, AboutPage, ContactPage, CollectionPage, ... */
export function pageNode(type: string, url: string, name: string, description?: string, extra: JsonLd = {}): JsonLd {
	return {
		'@type': type,
		'@id': url,
		url,
		name,
		...(description ? { description } : {}),
		isPartOf: { '@id': ids.website },
		inLanguage: SITE.language,
		...extra,
	};
}

/** An ItemList of links, for listing pages. */
export function itemList(items: { url: string; name: string }[]): JsonLd {
	return {
		'@type': 'ItemList',
		itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.url), name: it.name })),
	};
}
