// /static/img/og/blog/<post>.jpg: the share image for each published blog post.
import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../../../../../utils/tags';
import { shareCard } from '../../../../../utils/share-card';

export async function getStaticPaths() {
	return (await getPublishedPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await shareCard(props.post)), { headers: { 'Content-Type': 'image/jpeg' } });
