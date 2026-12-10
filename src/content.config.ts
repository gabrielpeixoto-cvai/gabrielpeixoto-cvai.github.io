import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // "main": first or main author. "coauthor": a publication I contributed to.
    authorship: z.enum(['main', 'coauthor']).default('main'),
    venue: z.string(),
    // An award of the paper, for example "Best Paper Award". Shown as a badge.
    award: z.string().optional(),
    // Icon before the venue line: a publisher logo, or a generic conference or journal icon.
    venueIcon: z.enum(['ieee', 'acm', 'arxiv', 'springer', 'conference', 'journal']).optional(),
    paperurl: z.string().url().optional(),
    citation: z.string(),
    excerpt: z.string().optional(),
    bibtex: z.string().optional(),
    translationHash: z.string().optional(),
    translationLocked: z.boolean().optional(),
  }),
});

const postLike = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).optional(),
  excerpt: z.string().optional(),
  translationHash: z.string().optional(),
  translationLocked: z.boolean().optional(),
});

const eventLike = z.object({
  title: z.string(),
  date: z.coerce.date(),
  type: z.string().optional(),
  venue: z.string().optional(),
  location: z.string().optional(),
  excerpt: z.string().optional(),
  translationHash: z.string().optional(),
  translationLocked: z.boolean().optional(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: postLike,
});
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: postLike,
});
const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: eventLike,
});
const teaching = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teaching' }),
  schema: eventLike,
});
const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    link: z.string().url().optional(),
    translationHash: z.string().optional(),
    translationLocked: z.boolean().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(
      z.object({
        name: z.string(),
        affiliation: z.union([z.string(), z.array(z.string())]).optional(),
        url: z.string().url().optional(),
      }),
    ),
    venue: z.string().optional(),
    date: z.coerce.date(),
    teaserImage: z.string().optional(),
    teaserVideo: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .optional(),
    excerpt: z.string().optional(),
    bibtex: z.string().optional(),
    unlisted: z.boolean().optional(),
    // SHA-256 hex of a passphrase. When set, the page renders behind a
    // client-side gate. NOTE: this is deterrence only — the content still
    // ships in the static HTML and is readable via View Source.
    passwordHash: z.string().optional(),
    translationHash: z.string().optional(),
    translationLocked: z.boolean().optional(),
  }),
});

const cv = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cv' }),
  schema: z.object({
    role: z.string(),
    education: z.array(
      z.object({
        date: z.string(),
        tag: z.string().optional(),
        title: z.string(),
        org: z.string(),
        place: z.string(),
      }),
    ),
    experience: z.array(
      z.object({
        date: z.string(),
        tag: z.string().optional(),
        title: z.string(),
        org: z.string(),
        place: z.string(),
        desc: z.string(),
      }),
    ),
    skills: z.array(z.object({ label: z.string(), items: z.array(z.string()) })),
    courses: z.array(z.object({ date: z.string(), name: z.string(), org: z.string() })),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
  }),
});

export const collections = { publications, blog, notes, talks, teaching, portfolio, projects, cv };
