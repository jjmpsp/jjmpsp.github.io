// The picture that represents an entry: its heroImage, else the first image in its text.
import fs from 'node:fs';
import path from 'node:path';

export const imageExists = (src?: string | null): src is string =>
	!!src && (/^https?:/.test(src) || fs.existsSync(path.join(process.cwd(), 'public', decodeURI(src))));

export function postImage(post: { body?: string; data: { heroImage?: string | null } }): string | undefined {
	const body = post.body ?? '';
	const firstImage = body.match(/!\[[^\]]*\]\((\/[^)\s]+\.(?:jpe?g|png|webp))/i)?.[1]
		?? body.match(/<img[^>]+src=["'](\/[^"']+\.(?:jpe?g|png|webp))["']/i)?.[1];
	return [post.data.heroImage, firstImage].find(imageExists);
}
