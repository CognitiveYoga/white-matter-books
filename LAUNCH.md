# Launch checklist

The site is built, but a few things are still placeholders. The README explains how to change each one.

## Needed before launch

- [ ] **Free pages:** replace the 10 placeholder images in `content/books/thank-you-came-out/` and rewrite `pageDescriptions`. Check that they are the right pages: copies shared under the Creative Commons license can't be taken back.
- [ ] **Cover:** the cover is drawn in code (`src/components/BookCover.astro`). Replace it with the real art.
- [x] **Wording:** approved, including the About and For Schools text, the 300 and 5,000 copy minimums, "ships Spring 2027", and that schools can pay by purchase order.
- [ ] **Quote email:** set `quoteEmail` in `content/settings.json`, then send a test request from a phone and a computer.
- [ ] **Search engines:** delete the rule in `public/_headers`. Until then, the site stays out of search results.

## Needed before taking orders

- [ ] **Checkout:** add a Stripe payment link for the paperback and one for the classroom set, with adjustable quantity on.
- [ ] **Prices:** check that the price in Stripe matches the price on the site.
- [ ] **Pre-orders:** make sure the Stripe page also says when the book ships.
- [ ] **Policies:** decide on shipping, returns, sales tax and a privacy policy. Get advice where you need it.
- [ ] **Test order:** buy one copy yourself, then refund it.

## Can wait

- [ ] **Videos:** add YouTube IDs in `content/videos.json`. Until then, the cards show "Coming soon".
- [ ] **Web address:** connect your own domain in Cloudflare.
- [ ] **Printing:** choose a print-on-demand service.
