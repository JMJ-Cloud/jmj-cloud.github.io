import { defineCollection, z } from 'astro:content';
import { PROJECT_AREAS } from '../lib/projects';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Browser tab and search result title, up to 48 characters. Falls back to the title.
    metaTitle: z.string().max(48).optional(),
    date: z.date(),
    author: z.string().default('JMJ Cloud'),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    // Search result description, up to 160 characters. Falls back to a shortened summary.
    description: z.string().max(160).optional(),
    updated: z.date().optional(),
    draft: z.boolean().default(false),
    // Overrides the date-based archive rule in src/lib/blog.ts
    archived: z.boolean().optional(),
  }),
});

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Browser tab and search result title, up to 48 characters. Falls back to the title.
    metaTitle: z.string().max(48).optional(),
    status: z.enum(['Active', 'Completed']),
    date: z.date(),
    year: z.number().optional(),
    summary: z.string(),
    // Search result description, up to 160 characters. Falls back to a shortened summary.
    description: z.string().max(160).optional(),
    technologies: z.array(z.string()).default([]),
    industry: z.string(),
    metrics: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    // Business area, used by the Portfolio filter
    area: z.enum(PROJECT_AREAS).optional(),
    // Three plain sentences shown at the top of the case study, written for a non-technical reader.
    // Only state what the case study itself supports.
    brief: z.object({ problem: z.string(), change: z.string(), result: z.string() }).optional(),
    // Three to five short steps, drawn as a diagram under the brief
    flow: z.array(z.string()).min(3).max(5).optional(),
  }),
});

const solutionsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.string(),
    technologies: z.array(z.string()).default([]),
    summary: z.string(),
    // Search result description, up to 160 characters. Falls back to a shortened summary.
    description: z.string().max(160).optional(),
    benefits: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

// AI service pages: each one opens with a buyer's question and a direct answer
const servicesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    name: z.string(),
    metaTitle: z.string(),
    description: z.string().max(160),
    cardText: z.string(),
    answer: z.string(),
    updated: z.date(),
    // Every figure must link to a published page that supports it
    proof: z.array(z.object({ value: z.string(), label: z.string(), href: z.string() })),
    promptHeading: z.string(),
    promptText: z.string(),
    order: z.number(),
  }),
});

export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
  solutions: solutionsCollection,
  services: servicesCollection,
};
