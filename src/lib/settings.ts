import { z } from 'astro/zod';
import settings from '../../content/settings.json';

const schema = z.strictObject({
  /** Where school quote requests go. It is public. "" keeps the form switched off. */
  quoteEmail: z.union([z.literal(''), z.email()]),
});

export const { quoteEmail } = schema.parse(settings);
