import { getCollection, type CollectionEntry } from 'astro:content';

export type Book = CollectionEntry<'books'>['data'];
export type BookWithPage = Exclude<Book, { status: 'coming-soon' }>;

/** Books still marked "coming-soon" have no page of their own yet. */
export const hasPage = (book: Book): book is BookWithPage => book.status !== 'coming-soon';

/** Background and title color for each card tint. */
export const tints: Record<Book['tint'], string> = {
  peach: 'bg-peach text-teal',
  butter: 'bg-butter-soft text-gold',
  blush: 'bg-blush text-rust',
};

export const bookUrl = (book: Book) => `/books/${book.slug}`;

export async function getBooks(): Promise<Book[]> {
  const entries = await getCollection('books');
  return entries.map(({ data }) => data).sort((a, b) => a.order - b.order);
}

/** The book in the home page banner: the first one that has a page. */
export async function getFeaturedBook(): Promise<BookWithPage> {
  const book = (await getBooks()).find(hasPage);
  if (!book) throw new Error('At least one book must be "upcoming" or "available".');
  return book;
}
