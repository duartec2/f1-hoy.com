import {defineCollection, z} from 'astro:content';
import {getSiteConfig} from '../utils/config';

const siteConfig = getSiteConfig();

const blogCollection = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: z.string().optional(),
        tags: z.array(z.string()).default([]),
        categories: z.array(z.string()).default([]),
        subject: z.string().optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        author: z.string().default(siteConfig.author),
        source: z.string().optional(),
        sourceUrl: z.string().optional(),

    })
});

export const collections = {
    blog: blogCollection,
};