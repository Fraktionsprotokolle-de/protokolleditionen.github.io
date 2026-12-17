import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({
    title: z.string(),
    categories: z.array(z.string()).default(['Aktuelles']),
    date: z.coerce.date().optional(),
    layout: z.string().optional(),
  }),
});

export const collections = { posts };
