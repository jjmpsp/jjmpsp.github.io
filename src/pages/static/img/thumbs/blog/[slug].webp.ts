// /static/img/thumbs/blog/<post>.webp: the square picture shown beside each post in lists.
import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../../../../../utils/tags';
import { postThumb } from '../../../../../utils/share-card';

export async function getStaticPaths() {
	return (await getPublishedPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await postThumb(props.post)), { headers: { 'Content-Type': 'image/webp' } });
