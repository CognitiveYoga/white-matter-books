import type { BookWithPage } from './books';

export interface Product {
  id: string;
  name: string;
  book: BookWithPage;
  /** Number of books in the product. */
  copies: number;
  price: number;
  /** Shown beside the price, such as a pre-order notice. */
  note?: string;
  checkoutUrl: string;
}

/** What the store sells for one book. The paperback always comes first. */
export function getProducts(book: BookWithPage): [Product, ...Product[]] {
  const note = book.status === 'upcoming' ? `Pre-order · ships ${book.release}` : undefined;
  const link = (url: string) => url || '/checkout-soon';
  const paperback: Product = {
    id: `${book.slug}-paperback`,
    name: `${book.title}\u00a0· paperback`,
    book,
    copies: 1,
    price: book.price,
    note,
    checkoutUrl: link(book.checkoutUrl),
  };
  if (!book.classroomSet) return [paperback];

  const { copies, price, checkoutUrl } = book.classroomSet;
  return [
    paperback,
    {
      id: `${book.slug}-classroom-set`,
      name: `${book.title}\u00a0· classroom set of ${copies}`,
      book,
      copies,
      price,
      note,
      checkoutUrl: link(checkoutUrl),
    },
  ];
}
