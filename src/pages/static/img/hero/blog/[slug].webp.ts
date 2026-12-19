// /static/img/hero/blog/<post>.webp: the banner at the top of each blog post.
import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../../../../../utils/tags';
import { postHero } from '../../../../../utils/share-card';

export async function getStaticPaths() {
	return (await getPublishedPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await postHero(props.post)), { headers: { 'Content-Type': 'image/webp' } });
