# Storyblok rich text in React Server Components

The demo behind [Cleaning Storyblok richtext in RSC](https://novicist.com/writing/cleaning-storyblok-richtext-in-rsc).

Storyblok's React renderer writes editor alignment, text colour and highlights onto the page as inline `style` attributes, and passes any attribute it doesn't recognise straight onto the element. A `style` attribute holding a CSS string makes React throw, which fails the whole server render.

This project shows both, and the fix: clean the rich text JSON before it reaches the renderer.

## Routes

- `/raw` renders the rich text as it is. A link with a custom `style` attribute takes the page down with a 500.
- `/inline` renders it without that link. It works, but alignment, colour and highlights come out as inline styles, and the page's `style-src 'self'` policy blocks them.
- `/clean` runs the rich text through `cleanRichText` first, then renders it twice at different sizes using the `data` prop.
- `/imported` runs the same content, written as HTML with inline styles, through Storyblok's own importer, `htmlToStoryblokRichtext`, and renders the result. The importer keeps the link's `style` string, so this page fails with a 500 too.
- `/imported/clean` cleans the imported rich text first.

## Against a real space

The routes above use a local copy of the rich text. These two use a real Storyblok space instead, to check whether the problem survives Storyblok's own APIs.

- `/live` fetches the story through the Content Delivery API and renders it as it is.
- `/live/clean` fetches the same story and runs it through `cleanRichText` first.

Use a personal test space. Copy `.env.example` to `.env.local` and fill in the space ID, region, a personal access token and a preview token. Then:

```bash
pnpm seed
pnpm build && pnpm start
```

`pnpm seed` creates an `article` content type with one rich text field, writes the demo's rich text to a story called `richtext-check` through the Management API, publishes it, then reads it back and prints the link's attributes as stored. If the custom `style` string is still there, `/live` returns a 500. If Storyblok dropped it, `/live` renders.

## Getting started

```bash
pnpm install
pnpm dev
```

## Tests

The Playwright tests build the app and run against the production server. The two tests for `/live` and `/live/clean` read `.env.local` and only run once you've set a preview token and run `pnpm seed`. Without one, they're skipped.

```bash
pnpm exec playwright install chromium
pnpm test
```

## Comparing SDK versions

`pnpm compare` installs `@storyblok/react` 7.2.0, 7.5.2 and 8.0.0 into temporary folders, renders the same cases through each one, and prints the HTML or the error.

## Where to look

- `src/app/db/storyblok.ts` reads the seeded story through the Content Delivery API.
- `src/utils/cleanRichText.ts` removes the attributes and marks your site doesn't accept.
- `src/components/molecules/typowrapper` renders cleaned rich text through custom heading and paragraph components, sized per instance.
- `src/lib/article.ts` is the rich text used on the local routes.
- `src/lib/imported.ts` turns HTML into rich text with Storyblok's importer.
