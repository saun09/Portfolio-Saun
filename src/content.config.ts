import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { factIds } from './data/facts';

const link = z.object({ label: z.string(), url: z.string() });

/**
 * A gallery image.
 * - `size: narrow` suits phone screens (they sit side by side); `wide` spans the row.
 * - `more: true` puts it in the collapsed "All charts" section instead of the main gallery.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const figure = (image: () => any) =>
  z.object({
    src: image(),
    alt: z.string(),
    caption: z.string().optional(),
    size: z.enum(['wide', 'narrow']).default('wide'),
    more: z.boolean().default(false),
  });

/**
 * Optional text fields: leave them out (or set to "TODO") when unknown.
 * Layouts render a visible TODO marker in `npm run dev` and nothing in production;
 * `npm run build` lists every TODO it finds.
 */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    companyNote: z.string().optional(),
    role: z.string(),
    location: z.string(),
    start: z.string(), // display string, e.g. "Dec 2025"
    end: z.string(),
    order: z.number(), // lower = shown first
    // Up to three headline numbers. `value` is shown as written (e.g. "30,000+", "28%").
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    // The story of the role goes in the Markdown body, as paragraphs.
    projects: z.array(z.string()).default([]), // slugs in the projects collection
    fact: z.enum(factIds).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // one line, used in lists
      story: z.array(z.string()).default([]), // paragraphs shown on /projects; falls back to summary
      period: z.string(),
      context: z.string().optional(), // e.g. "Rove Health internship", "Hackathon"
      problem: z.string(),
      role: z.array(z.string()), // what *I* did; team work states only my part
      stack: z.array(z.string()).default([]),
      results: z.array(z.string()).default([]),
      links: z.array(link).default([]),
      research: z.string().optional(), // slug in the research collection
      featured: z.boolean().default(false),
      order: z.number(),
      icon: z.string().default('folder'), // lucide-static icon name for the generated thumbnail
      accent: z.enum(['orange', 'lime', 'paper']).default('orange'),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      thumbnailPosition: z.string().default('center'), // CSS object-position for the square crop
      // Large image under the page title.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Screenshots / photos shown after the approach. See `figure` below.
      gallery: z.array(figure(image)).default([]),
      fact: z.enum(factIds).optional(),
    }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) => z.object({
    gallery: z.array(figure(image)).default([]),
    title: z.string(),
    shortTitle: z.string(),
    status: z.enum(['published', 'in-press', 'under-review']),
    venue: z.string(),
    publisher: z.string().optional(),
    year: z.number(),
    authors: z.array(z.string()),
    authorsNote: z.string().optional(),
    summary: z.string(), // 1–3 sentences of prose, shown on /research
    contribution: z.string(), // your part, as prose
    selfName: z.string().default('Saundarya Subramaniam'), // bolded in the author list
    links: z.array(link).default([]),
    project: z.string().optional(), // slug in the projects collection
    order: z.number(),
    fact: z.enum(factIds).optional(),
  }),
});

const beyond = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/beyond' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['music', 'award', 'leadership', 'service']),
      role: z.string().optional(),
      period: z.string().optional(),
      highlights: z.array(z.string()).default([]),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      // Music card: a plain list of ensembles and a one-line summary of numbers.
      ensembles: z.array(z.object({ name: z.string(), kind: z.string() })).default([]),
      statsLine: z.string().optional(), // e.g. "Led an 18-member band · 7+ arrangements · 10+ performances"
      // Photos for the card. The first is shown large; the next two smaller.
      // `position` is the CSS object-position of the crop.
      photos: z
        .array(z.object({ src: image(), alt: z.string(), position: z.string().default('center') }))
        .default([]),
      order: z.number(),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    url: z.url(), // the post on Medium
    gist: z.string(), // 1–2 sentences, in prose
    tags: z.array(z.string()).default([]),
    // Cover image, kept exactly as on Medium. Lives in public/writing/ (served as-is so animated covers keep animating).
    cover: z.object({
      src: z.string(),
      width: z.number(),
      height: z.number(),
      alt: z.string(),
      fit: z.enum(['cover', 'contain']).default('cover'), // 'contain' for banner-shaped covers
    }),
  }),
});

export const collections = { experience, projects, research, beyond, writing };
