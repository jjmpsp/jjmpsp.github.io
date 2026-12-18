import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each collection reads the Markdown files in its folder. The entry id is the file path without
// the extension (e.g. "europe/france"), which is also the page URL, so links match the old site.
const md = (folder: string) =>
    glob({ pattern: '**/*.md', base: `./src/content/${folder}`, generateId: ({ entry }) => entry.replace(/\.md$/, '') });

const commonSchema = z.object({
    title: z.string(),
    description: z.string().nullable().optional(),
    date: z.coerce.date().optional(), // handles strings that look like dates
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false), // Drafts are not built
    archived: z.boolean().default(false), // Mark old content as archived
    heroImage: z.string().nullable().optional(),
    canonical: z.string().nullable().optional(),
    ogDescription: z.string().nullable().optional(),
    // Projects and portfolio: what needed solving and what came of it (shown in a summary card).
    problem: z.string().optional(),
    outcome: z.string().optional(),
});

const blog = defineCollection({
    loader: md('blog'),
    schema: commonSchema.extend({
        date: z.coerce.date(), // Blog posts must have a date
    }),
});

const travel = defineCollection({
    loader: md('travel'),
    schema: commonSchema.extend({
        featuredImage: z.string().optional(), // file name in /static/img/countries/
        images: z.array(z.string()).optional(), // photo gallery
    }),
});

export const collections = {
    blog,
    travel,
    projects: defineCollection({ loader: md('projects'), schema: commonSchema }),
    portfolio: defineCollection({
        loader: md('portfolio'),
        schema: commonSchema.extend({
            duration: z.string().optional(), // e.g. "May 2015 - Jan 2016"
            role: z.string().optional(),
            skills: z.array(z.string()).optional(),
        }),
    }),
    resources: defineCollection({ loader: md('resources'), schema: commonSchema }),
    'money_savings': defineCollection({ loader: md('money_savings'), schema: commonSchema }),
    'product_reviews': defineCollection({ loader: md('product_reviews'), schema: commonSchema }),
};
