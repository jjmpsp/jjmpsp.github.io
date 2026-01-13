import { defineCollection, z } from 'astro:content';

const commonSchema = z.object({
    title: z.string(),
    description: z.string().nullable().optional(),
    date: z.coerce.date().optional(), // handles strings that look like dates
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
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

const projects = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const tutorials = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const portfolio = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const travel = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const timeline = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const moneySavings = defineCollection({
    type: 'content',
    schema: commonSchema,
});

const productReviews = defineCollection({
    type: 'content',
    schema: commonSchema,
});

export const collections = {
    blog,
    projects,
    tutorials,
    portfolio,
    travel,
    timeline,
    'money_savings': moneySavings,
    'product_reviews': productReviews,
};
