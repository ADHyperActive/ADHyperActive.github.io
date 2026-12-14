import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum([
      'Embedded & PCB',
      'Robotics & Control',
      'Systems & Software',
      'Mechanical & CAD',
    ]),
    status: z.enum(['Deployed', 'In Progress', 'Archived']).default('Deployed'),
    stack: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects };