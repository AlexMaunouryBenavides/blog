import { defineCollection, z } from 'astro:content';

const personnagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.number(),
    title: z.string(),
    date: z.string(),
    continent: z.string(),
    religion: z.string(),
    keywords: z.array(z.string()),
    cover: z.string(),
    summary: z.string(),
  }),
});

export const collections = {
  personnages: personnagesCollection,
};
