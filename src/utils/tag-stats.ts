import type { TagGroup } from './tags';
import { readingTime } from './reading-time';
import { slugifyTag } from './urls';

export interface RelatedTag {
	slug: string;
	tag: string;
	/** Posts that carry both tags. */
	shared: number;
}

export interface TagStats {
	count: number;
	first: Date;
	latest: Date;
	/** Reading time of every post together, in minutes. */
	totalMinutes: number;
	averageMinutes: number;
	/** The year with the most posts; null when every post is from the same year. */
	busiestYear: { year: number; count: number } | null;
	related: RelatedTag[];
}

/**
 * Numbers for a tag page, worked out from its posts at build time.
 * `groups` is every tag group, used to name and rank the tags that appear alongside this one.
 */
export function tagStats(group: TagGroup, groups: TagGroup[], maxRelated = 6): TagStats {
	const { posts } = group;
	const times = posts.map((p) => p.data.date.valueOf());
	const totalMinutes = posts.reduce((sum, p) => sum + readingTime(p.body), 0);

	const years = new Map<number, number>();
	for (const p of posts) {
		const y = p.data.date.getUTCFullYear();
		years.set(y, (years.get(y) ?? 0) + 1);
	}
	// Most posts first; on a tie, the more recent year.
	const [busiest] = [...years].sort((a, b) => b[1] - a[1] || b[0] - a[0]);

	const bySlug = new Map(groups.map((g) => [g.slug, g]));
	const shared = new Map<string, number>();
	for (const p of posts) {
		const seen = new Set<string>();
		for (const t of p.data.tags ?? []) {
			const s = slugifyTag(t);
			if (!s || s === group.slug || seen.has(s)) continue;
			seen.add(s);
			shared.set(s, (shared.get(s) ?? 0) + 1);
		}
	}
	const related = [...shared]
		.map(([slug, n]) => ({ slug, tag: bySlug.get(slug)?.tag ?? slug, shared: n, size: bySlug.get(slug)?.posts.length ?? 0 }))
		.sort((a, b) => b.shared - a.shared || b.size - a.size || a.tag.localeCompare(b.tag))
		.slice(0, maxRelated)
		.map(({ slug, tag, shared }) => ({ slug, tag, shared }));

	return {
		count: posts.length,
		first: new Date(Math.min(...times)),
		latest: new Date(Math.max(...times)),
		totalMinutes,
		averageMinutes: Math.max(1, Math.round(totalMinutes / posts.length)),
		busiestYear: years.size > 1 ? { year: busiest[0], count: busiest[1] } : null,
		related,
	};
}

/** 45 -> "45 min", 135 -> "2 hr 15 min", 120 -> "2 hr" */
export function formatMinutes(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (!h) return `${m} min`;
	return m ? `${h} hr ${m} min` : `${h} hr`;
}

/** "August 2025" (or "Aug 2025"), in UTC like the rest of the site's dates. */
export function formatMonthYear(date: Date, month: 'long' | 'short' = 'long'): string {
	return date.toLocaleDateString('en-GB', { month, year: 'numeric', timeZone: 'UTC' });
}

/**
 * A meta description from an overview: the whole thing if it fits, otherwise as many
 * full sentences as fit in `max` characters.
 */
export function metaFromOverview(overview: string, max = 300): string {
	if (overview.length <= max) return overview;
	let out = '';
	for (const sentence of overview.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [overview]) {
		if ((out + sentence).trim().length > max) break;
		out += sentence;
	}
	return out.trim() || overview.slice(0, max - 1).trimEnd() + '…';
}
