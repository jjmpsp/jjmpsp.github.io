import { defineCollection, z } from 'astro:content';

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
});

const blog = defineCollection({
    type: 'content',
    schema: commonSchema.extend({
        date: z.coerce.date(), // Blog posts must have a date
    }),
});

const travel = defineCollection({
    type: 'content',
    schema: commonSchema.extend({
        featuredImage: z.string().optional(), // file name in /static/img/countries/
        images: z.array(z.string()).optional(), // photo gallery
    }),
});

export const collections = {
    blog,
    travel,
    projects: defineCollection({ type: 'content', schema: commonSchema }),
    portfolio: defineCollection({
        type: 'content',
        schema: commonSchema.extend({
            duration: z.string().optional(), // e.g. "May 2015 - Jan 2016"
            role: z.string().optional(),
            skills: z.array(z.string()).optional(),
        }),
    }),
    resources: defineCollection({ type: 'content', schema: commonSchema }),
    'money_savings': defineCollection({ type: 'content', schema: commonSchema }),
    'product_reviews': defineCollection({ type: 'content', schema: commonSchema }),
};
