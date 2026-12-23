import type { CollectionEntry } from 'astro:content';
import type { TagGroup } from './tags';
import { readingTime } from './reading-time';
import { slugifyTag } from './urls';

type Post = CollectionEntry<'blog'>;

export interface PeriodStats {
	count: number;
	totalMinutes: number;
	averageMinutes: number;
	/** The longest post by reading time; on a tie, the most recent. */
	longest: { post: Post; minutes: number };
	/** The tags used most in the period, most first. */
	topTags: { slug: string; tag: string; count: number }[];
}

/** Numbers for an archive page (a year or a month), worked out from its posts at build time. */
export function periodStats(posts: Post[], groups: TagGroup[], maxTags = 6): PeriodStats {
	const timed = posts.map((post) => ({ post, minutes: readingTime(post.body) }));
	const totalMinutes = timed.reduce((sum, t) => sum + t.minutes, 0);
	const [longest] = [...timed].sort((a, b) => b.minutes - a.minutes || b.post.data.date.valueOf() - a.post.data.date.valueOf());

	const bySlug = new Map(groups.map((g) => [g.slug, g]));
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const slug of new Set((post.data.tags ?? []).map(slugifyTag).filter(Boolean))) {
			counts.set(slug, (counts.get(slug) ?? 0) + 1);
		}
	}
	const topTags = [...counts]
		.map(([slug, count]) => ({ slug, tag: bySlug.get(slug)?.tag ?? slug, count, size: bySlug.get(slug)?.posts.length ?? 0 }))
		.sort((a, b) => b.count - a.count || b.size - a.size || a.tag.localeCompare(b.tag))
		.slice(0, maxTags)
		.map(({ slug, tag, count }) => ({ slug, tag, count }));

	return {
		count: posts.length,
		totalMinutes,
		averageMinutes: Math.max(1, Math.round(totalMinutes / posts.length)),
		longest,
		topTags,
	};
}

/** Posts per month of a year, as [month number 1-12, count], in calendar order. */
export function postsByMonth(posts: Post[]): [number, number][] {
	const months = new Map<number, number>();
	for (const p of posts) {
		const m = p.data.date.getUTCMonth() + 1;
		months.set(m, (months.get(m) ?? 0) + 1);
	}
	return [...months].sort((a, b) => a[0] - b[0]);
}

/**
 * Where `value` ranks among `values`, highest first, with ties sharing a rank
 * ([7, 5, 5, 1]: 5 is "2nd").
 */
export function rankOf(value: number, values: number[]): number {
	return values.filter((v) => v > value).length + 1;
}
