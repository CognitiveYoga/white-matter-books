import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const shared = {
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and hyphens'),
  /** Position in "Our books": 1 comes first. */
  order: z.number().int().positive(),
  title: z.string().min(1),
  tagline: z.string().min(1),
  /** Card color. */
  tint: z.enum(['peach', 'butter', 'blush']),
};

/** The product's Stripe payment link. "" shows a "Checkout opens soon" page instead. */
const checkoutUrl = z.union([z.literal(''), z.url({ protocol: /^https$/ })]);

const details = {
  ...shared,
  release: z.string().min(1),
  ages: z.string().min(1),
  pages: z.number().int().positive(),
  freePages: z.number().int().positive(),
  /** Paperback price in US dollars. */
  price: z.number().positive(),
  checkoutUrl,
  classroomSet: z
    .strictObject({
      copies: z.number().int().positive(),
      price: z.number().positive(),
      checkoutUrl,
    })
    .optional(),
  description: z.string().min(1),
  /** What each free page shows and says, in order, for people who can't see it. */
  pageDescriptions: z.array(z.string().min(1)),
};

// strictObject turns a misspelled field into a build error instead of ignoring it.
const books = defineCollection({
  loader: glob({ base: './content/books', pattern: '*.json' }),
  schema: z.discriminatedUnion('status', [
    // Listed on the home page only, with no page of its own yet.
    z.strictObject({ ...shared, status: z.literal('coming-soon') }),
    z.strictObject({ ...details, status: z.literal('upcoming') }),
    z.strictObject({ ...details, status: z.literal('available') }),
  ]),
});

const videos = defineCollection({
  loader: file('./content/videos.json'),
  schema: z.strictObject({
    id: z.string(),
    /** Position in the list: 1 comes first. */
    order: z.number().int().positive(),
    title: z.string().min(1),
    color: z.enum(['ink', 'teal']),
    /** The part of the YouTube link after "v=". Null shows "Coming soon". */
    youtubeId: z
      .string()
      .regex(/^[\w-]{11}$/, 'A YouTube ID has 11 characters')
      .nullable(),
  }),
});

export const collections = { books, videos };
