# docs.mdblist.com

Documentation site for [mdblist.com](https://mdblist.com), built with [Astro Starlight](https://starlight.astro.build) and styled after the mdblist.com v2 design.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
```

## Layout

- `src/content/docs/` — pages (Markdown/MDX). A file's path is its URL: `docs/supporter.mdx` → `/docs/supporter`.
- `src/data/supporter.ts` — supporter tiers and limits; the tier cards and comparison table on the Supporter page are generated from it.
- `src/styles/mdb.css` — theme (colours, type and components matching mdbweb v2).
- `public/` — images (`/assets/images/...`) and favicons, served as is.
- `astro.config.mjs` — site config and sidebar.

## Deploy

Cloudflare Pages: build command `npm run build`, output directory `dist`. Node 22 (from `.node-version`; Astro 7 needs 22.23.4 or newer).
