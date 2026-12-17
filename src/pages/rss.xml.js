import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
    const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
        (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
    );
    return rss({
        title: 'Joel Murphy | Personal Website',
        description: 'Personal website of Joel Murphy, a senior IT and digital leader.',
        site: context.site,
        items: posts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date || new Date(),
            description: post.data.description || '',
            link: `/blog/${post.slug}.html`,
        })),
        customData: `<language>en-gb</language>`,
    });
}
