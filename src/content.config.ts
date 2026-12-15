import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      category: z.enum([
        'Embedded',
        'Robotics',
        'Software',
        'Mechanical',
        'CAD',
        'Other'
      ]),
      status: z.enum(['Deployed', 'In Progress', 'Archived']).default('Deployed'),
      stack: z.array(z.string()),
      repoUrl: z.string().url().optional(),
      featured: z.boolean().default(false),
      // Path relative to this Markdown file; processed by Astro's image pipeline.
      image: image().optional(),
      imageAlt: z.string().optional(),
      // URL path (e.g. /media/clip.mp4) served from public/.
      video: z.string().optional(),
      // 3D models (STL) served from public/, rendered with the <cad-viewer> element.
      cad: z
        .array(
          z.object({
            src: z.string(),
            label: z.string().optional(),
            height: z.number().optional(),
          }),
        )
        .optional(),
      // PDFs served from public/, rendered with the <pdf-embed> element.
      documents: z
        .array(
          z.object({
            src: z.string(),
            label: z.string(),
            height: z.number().optional(),
          }),
        )
        .optional(),
    }),
});

export const collections = { projects };