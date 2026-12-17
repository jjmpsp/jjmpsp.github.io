// The site is built with `build.format: 'file'`, so every page is written as
// `/path/name.html`. This keeps the URLs the old Jekyll site used, and works on
// GitHub Pages without relying on extension-less or trailing-slash resolution.

/** Turn a tag into a URL-safe slug, e.g. "CI/CD" -> "ci-cd", "C#" -> "c-sharp". */
export function slugifyTag(tag: string): string {
	return tag
		.toLowerCase()
		.replace(/c#/g, 'c-sharp')
		.replace(/\+\+/g, 'pp')
		.replace(/\.net/g, 'dotnet')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** Build the URL of a page from a path without extension, e.g. "/blog/foo" -> "/blog/foo.html". */
export function pageUrl(path: string): string {
	if (path === '/' || path === '') return '/';
	return `${path.replace(/\/+$/, '')}.html`;
}

export const tagUrl = (tag: string) => pageUrl(`/tags/${slugifyTag(tag)}`);
