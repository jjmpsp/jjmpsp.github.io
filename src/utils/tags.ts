import { getCollection, type CollectionEntry } from 'astro:content';
import { slugifyTag } from './urls';

export interface TagGroup {
	slug: string;
	tag: string;
	posts: CollectionEntry<'blog'>[];
}

/**
 * Every tag used by a published blog post, grouped by slug so that tags which
 * differ only by case or punctuation ("Kubernetes", "kubernetes") share a page.
 * Sorted by number of posts, most first.
 */
export async function getTagGroups(): Promise<TagGroup[]> {
	const posts = await getPublishedPosts();
	const groups = new Map<string, TagGroup>();
	for (const post of posts) {
		for (const tag of post.data.tags ?? []) {
			const slug = slugifyTag(tag);
			if (!slug) continue;
			const group = groups.get(slug) ?? { slug, tag, posts: [] };
			if (!group.posts.includes(post)) group.posts.push(post);
			groups.set(slug, group);
		}
	}
	return [...groups.values()].sort(
		(a, b) => b.posts.length - a.posts.length || a.tag.localeCompare(b.tag),
	);
}

/** Published blog posts, newest first. */
export async function getPublishedPosts() {
	const posts = await getCollection('blog', ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
