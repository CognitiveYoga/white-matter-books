# White Matter Books

The website for White Matter Books, a family-run children's publishing company in Los Angeles.

It is a fully static site built with [Astro](https://astro.build), TypeScript and Tailwind CSS.

## Set up

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open <http://localhost:4321>.

## Commands

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `npm run dev`     | Runs the site on your computer and reloads as you edit  |
| `npm run check`   | Checks the code for type errors                         |
| `npm run build`   | Checks the code, then builds the finished site in `dist/` |
| `npm run preview` | Serves the finished build so you can test it            |

## Settings

Copy `.env.example` to `.env` to change settings on your own computer. On the web host, set them in the host's dashboard.

| Setting                | Default | What it does                                                       |
| ---------------------- | ------- | ------------------------------------------------------------------ |
| `PUBLIC_LOGIN_ENABLED` | `false` | `false` shows "Log in · coming soon". Leave it off: there is no login page yet. |

Anything that starts with `PUBLIC_` is visible to visitors. Never put a secret in one, and never commit a `.env` file.

## Where things are

| Path                    | What's there                              |
| ----------------------- | ----------------------------------------- |
| `content/books/`        | One file per book                         |
| `content/videos.json`   | The video list                            |
| `src/pages/`            | One file per page                         |
| `src/layouts/Base.astro` | The frame around every page: head, header, footer |
| `src/components/`       | Reusable pieces, such as the header       |
| `src/styles/global.css` | Brand colors, fonts and shared styles     |
| `public/`               | Files served as they are, such as the logo |

## Add or change content

**A book:** copy a file in `content/books/` and edit it.

- `status` is `coming-soon` (listed on the home page only), `upcoming` (has its own page, not out yet) or `available`.
- `slug` becomes the web address, such as `/books/thank-you-came-out`.
- `order` sets its place in the list, and `tint` its card color: `peach`, `butter` or `blush`.
- `upcoming` and `available` books also need everything in `thank-you-came-out.json`.

**A book's free pages:** put the page images in a folder named after the book's `slug`, such as `content/books/thank-you-came-out/`. Name them `page-01.png`, `page-02.png` and so on (`.jpg` and `.webp` work too), at least 1700 pixels wide.

- Set `freePages` to the number of images. If the two don't match, the build stops, so an extra page can't be published by mistake.
- Describe each page in `pageDescriptions`, in order: what it shows and what it says. Screen readers read these aloud.
- The online reader, the thumbnails and the free PDF are all made from these images. There is no separate PDF to upload.

**Prices and checkout:** in the book's file, `price` is the paperback and `classroomSet` is the set. Remove `classroomSet` if a book has none.

- `checkoutUrl` is that product's Stripe payment link. While it is `""`, "Check out" opens a "Checkout opens soon" page.
- When you create a payment link in Stripe, turn on **Let customers adjust quantity**. The cart tells shoppers they can choose how many at checkout.
- The price on the site and the price in Stripe are separate. Change both together.
- Print-on-demand is not connected. It would start from the orders in Stripe, not from this site.

**School quote requests:** put the address in `quoteEmail` in `content/settings.json`. It will be public. While it is `""`, the form is switched off. The form opens the visitor's own email app, and this site stores nothing.

**A video:** in `content/videos.json`, replace `null` in `youtubeId` with the part of the YouTube link after `v=`, in quotes. Nothing loads from YouTube until a visitor presses play.

A missing or misspelled field stops the build and names the file, so a mistake can't reach the live site.

## Deploy

The site is set up for [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/), using the settings in `wrangler.jsonc`.

To connect it the first time, open **Workers & Pages** in the Cloudflare dashboard, choose **Create application**, then **GitHub**, and pick this repository. Use these settings:

- Project name: `white-matter-books` (it must match `wrangler.jsonc`)
- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

After that, every change merged into `main` goes live by itself.

**Before launch:** delete the rule in `public/_headers`. It keeps the unfinished site out of search results.

## Ground rules

- Collect no personal data from children: no accounts, comments, tracking or analytics.
- Never publish children's photos, last names or school names.
- Never commit secrets.
- Commit only the free sample pages. Full books and unreleased art stay out of this repository.
