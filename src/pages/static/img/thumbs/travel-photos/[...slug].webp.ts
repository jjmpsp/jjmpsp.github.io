// /static/img/thumbs/travel-photos/<continent>/<place>/<n>.webp: a tiny square of every travel photo,
// for the photo mosaic in the travel story, so all of them can show without loading the full photos.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute } from 'astro';
import { getTrips } from '../../../../../utils/travel';

export async function getStaticPaths() {
	return (await getTrips()).flatMap((trip) =>
		(trip.data.images ?? []).map((photo, n) => ({ params: { slug: `${trip.id}/${n + 1}` }, props: { src: photo.src } })),
	);
}

export const GET: APIRoute = async ({ props }) => {
	const file = path.join(process.cwd(), 'public', props.src);
	const webp = await sharp(fs.readFileSync(file)).rotate().resize(144, 144, { fit: 'cover' }).webp({ quality: 55 }).toBuffer();
	return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
