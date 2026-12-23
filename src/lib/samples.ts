import type { ImageMetadata } from 'astro';
import type { BookWithPage } from './books';

const images = import.meta.glob<ImageMetadata>('/content/books/*/page-*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export interface SamplePage {
  number: number;
  image: ImageMetadata;
  alt: string;
  /** Path from the project folder, used to read the original file for the PDF. */
  file: string;
}

export const samplePdfUrl = (book: BookWithPage) => `/samples/${book.slug}-sample.pdf`;

/**
 * The free pages of a book, from content/books/<slug>/page-01.png and so on.
 * Stops the build if the count is off, so that no paid page is published by mistake.
 */
export function getSamplePages(book: BookWithPage): SamplePage[] {
  const folder = `/content/books/${book.slug}/`;
  const files = Object.keys(images)
    .filter((path) => path.startsWith(folder))
    .sort();
  const { freePages, pageDescriptions } = book;

  if (files.length !== freePages) {
    throw new Error(`${folder} has ${files.length} page images, but freePages is ${freePages}.`);
  }
  if (pageDescriptions.length !== freePages) {
    throw new Error(
      `${book.slug}.json has ${pageDescriptions.length} pageDescriptions, but freePages is ${freePages}.`,
    );
  }

  return files.map((path, index) => {
    const number = index + 1;
    const expected = `page-${String(number).padStart(2, '0')}.`;
    if (!path.startsWith(folder + expected)) {
      throw new Error(`Expected ${folder}${expected}* but found ${path}.`);
    }
    return { number, image: images[path], alt: pageDescriptions[index], file: path.slice(1) };
  });
}
