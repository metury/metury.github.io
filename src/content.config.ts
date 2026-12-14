import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const aoc = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/aoc' }),
  schema: z.object({
    year: z.number(),
    day: z.number().min(1).max(25),
    title: z.string(),
    language: z.string().default('code'),
    summary: z.string(),
  }),
});

export const collections = { aoc };
