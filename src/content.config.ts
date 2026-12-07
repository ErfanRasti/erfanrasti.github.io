import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  url: z.string(),
});

/** Projects: one Markdown file per project in src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    period: z.string().optional(),
    category: z.enum(['Research', 'Machine Learning', 'Open Source', 'Teaching', 'Coursework']),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    imageAlt: z.string(),
    imageCredit: link.optional(),
    links: z.array(link).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Publications: one Markdown file per paper or book in src/content/publications/. */
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    authorNotes: z.array(z.string()).default([]),
    date: z.coerce.date(),
    type: z.enum(['Journal article', 'Conference paper', 'Manuscript', 'Book']),
    status: z.enum(['Published', 'In preparation']).default('Published'),
    venue: z.string(),
    venueShort: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    links: z.array(link).default([]),
  }),
});

export const collections = { projects, publications };
