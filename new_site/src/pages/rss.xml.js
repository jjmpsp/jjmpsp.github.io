import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
    const posts = (await getCollection('blog')).sort(
        (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
    );
    return rss({
        title: 'Joel Murphy | Personal Website',
        description: 'Personal website of Joel Murphy. A Senior Full Stack Developer, R&D, Cloud, DevOps, Infrastructure, and SysAdmin specialist.',
        site: context.site,
        items: posts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date || new Date(),
            description: post.data.description || '',
            link: `/blog/${post.slug}/`, // slug is sufficient with format: file? No, link should match output.
            // With format: 'file', /blog/slug.html. But Astro runtime handles this? 
            // RSS standard link should be the URL.
            // If format: 'file', then `/blog/${post.slug}.html`.
            // I should update link if I am using file format.
            // But maybe just standard path is fine if server rewrites?
            // GitHub Pages with .html files usually needs extension in URL unless using 'clean urls' (no extension).
            // But preserving legacy means .html?
            // User said "Preserve URLs". Legacy had .html.
            // So I should use .html in RSS too to match canonical.
        })).map(item => ({
            ...item,
            link: item.link.replace(/\/$/, '.html') // Remove trailing slash and add .html if it ended in /
        })),
        customData: `<language>en-gb</language>`,
    });
}
