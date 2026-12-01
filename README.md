# Storyblok rich text in React Server Components

The demo behind [Cleaning Storyblok richtext in RSC](https://novicist.com/writing/cleaning-storyblok-richtext-in-rsc).

Storyblok's React renderer writes editor alignment, text colour and highlights onto the page as inline `style` attributes, and passes any attribute it doesn't recognise straight onto the element. A `style` attribute holding a CSS string makes React throw, which fails the whole server render.

This project shows both, and the fix: clean the rich text JSON before it reaches the renderer.

## Routes

- `/raw` renders the rich text as it is. A link with a custom `style` attribute takes the page down with a 500.
- `/inline` renders it without that link. It works, but alignment, colour and highlights come out as inline styles, and the page's `style-src 'self'` policy blocks them.
- `/clean` runs the rich text through `cleanRichText` first, then renders it twice at different sizes using the `data` prop.

## Getting started

```bash
pnpm install
pnpm dev
```

## Tests

The Playwright tests build the app and run against the production server.

```bash
pnpm exec playwright install chromium
pnpm test
```

## Comparing SDK versions

`pnpm compare` installs `@storyblok/react` 7.2.0, 7.5.2 and 8.0.0 into temporary folders, renders the same cases through each one, and prints the HTML or the error.

## Where to look

- `src/utils/cleanRichText.ts` removes the attributes and marks your site doesn't accept.
- `src/components/molecules/typowrapper` renders cleaned rich text through custom heading and paragraph components, sized per instance.
- `src/lib/article.ts` is the rich text used on every route.
