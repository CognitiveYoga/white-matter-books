import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import fontkit from '@pdf-lib/fontkit';
import type { APIRoute, GetStaticPaths } from 'astro';
import { PDFDocument, PDFName, PDFString, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import sharp from 'sharp';
import { getBooks, hasPage, type BookWithPage } from '../../lib/books';
import { license } from '../../lib/license';
import { getSamplePages } from '../../lib/samples';

// Builds the free PDF from the same page images the site shows, so they always match.
export const getStaticPaths = (async () =>
  (await getBooks())
    .filter(hasPage)
    .map((book) => ({ params: { slug: book.slug }, props: { book } }))) satisfies GetStaticPaths;

const INCH = 72;
const WIDTH = 8.5 * INCH;
const ink = rgb(0.165, 0.145, 0.251);
const muted = rgb(0.353, 0.329, 0.439);
const teal = rgb(0.137, 0.447, 0.408);
const peach = rgb(1, 0.945, 0.886);

const font = (path: string) => readFile(resolve('node_modules/@fontsource', path));

function drawCentered(page: PDFPage, text: string, font: PDFFont, size: number, y: number, color = ink) {
  const width = font.widthOfTextAtSize(text, size);
  const x = (page.getWidth() - width) / 2;
  page.drawText(text, { x, y, size, font, color });
  return { x, width };
}

function addLink(pdf: PDFDocument, page: PDFPage, url: string, rect: number[]) {
  const link = pdf.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: rect,
    Border: [0, 0, 0],
    A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
  });
  page.node.addAnnot(pdf.context.register(link));
}

function addTitlePage(pdf: PDFDocument, book: BookWithPage, heading: PDFFont, body: PDFFont) {
  const page = pdf.addPage([WIDTH, WIDTH]);
  const middle = WIDTH / 2;
  page.drawRectangle({ x: 0, y: 0, width: WIDTH, height: WIDTH, color: peach });

  const titleSize = Math.min(48, (48 * (WIDTH - INCH)) / heading.widthOfTextAtSize(book.title, 48));
  drawCentered(page, book.title, heading, titleSize, middle + 60, teal);
  drawCentered(page, `Free sample: pages 1–${book.freePages} of ${book.pages}`, body, 18, middle + 20);
  drawCentered(page, 'White Matter Books · Los Angeles', body, 14, middle - 6, muted);

  drawCentered(page, `© ${new Date().getFullYear()} White Matter Books. ${license.terms}`, body, 12, 92);
  drawCentered(page, `under ${license.name}:`, body, 12, 75);
  const { x, width } = drawCentered(page, license.url, body, 12, 58, teal);
  addLink(pdf, page, license.url, [x, 54, x + width, 70]);
}

export const GET: APIRoute<{ book: BookWithPage }> = async ({ props: { book } }) => {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const heading = await pdf.embedFont(await font('fredoka/files/fredoka-latin-600-normal.woff'), {
    subset: true,
  });
  const body = await pdf.embedFont(await font('nunito/files/nunito-latin-400-normal.woff'), {
    subset: true,
  });

  pdf.setTitle(`${book.title}: free sample`, { showInWindowTitleBar: true });
  pdf.setAuthor('White Matter Books');
  pdf.setSubject(`${license.terms} under ${license.name} (${license.url})`);
  pdf.setLanguage('en');
  pdf.catalog.set(PDFName.of('PageLayout'), PDFName.of('SinglePage'));

  addTitlePage(pdf, book, heading, body);

  for (const { file } of getSamplePages(book)) {
    const jpeg = await sharp(resolve(file))
      .rotate()
      .resize({ width: 1700, withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 88, chromaSubsampling: '4:4:4' })
      .toBuffer();
    const image = await pdf.embedJpg(jpeg);
    const height = (WIDTH * image.height) / image.width;
    pdf.addPage([WIDTH, height]).drawImage(image, { x: 0, y: 0, width: WIDTH, height });
  }

  return new Response(new Uint8Array(await pdf.save()), {
    headers: { 'Content-Type': 'application/pdf' },
  });
};
