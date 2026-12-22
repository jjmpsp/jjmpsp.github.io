// /static/img/thumbs/travel/<continent>/<place>.webp: the small round photo for each place on the
// travel globe. Joel's own first photo where there is one, otherwise the page's cover photo.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute } from 'astro';
import { getTrips, mapPhoto } from '../../../../../utils/travel';

export async function getStaticPaths() {
	return (await getTrips()).filter((t) => mapPhoto(t)).map((trip) => ({ params: { slug: trip.id }, props: { trip } }));
}

export const GET: APIRoute = async ({ props }) => {
	const file = path.join(process.cwd(), 'public', mapPhoto(props.trip)!.src);
	const webp = await sharp(fs.readFileSync(file)).rotate().resize(256, 256, { fit: 'cover' }).webp({ quality: 70 }).toBuffer();
	return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
