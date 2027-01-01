# jaredaidenwolf.com

[![Built with Astro](https://astro.badg.es/v2/built-with-astro/tiny.svg)](https://astro.build)

The source for [jaredaidenwolf.com](https://jaredaidenwolf.com), my personal
site and blog. I'm a full-stack developer with over 20 years in
litigation-support data systems, and I'm building six AI engineering projects
in 34 weeks, in public. This site is where the case studies and write-ups live.

## What's on the site

- **Projects:** case studies that follow one arc: what was broken, what I
  built, and how I know it worked. For the AI projects, that proof is a
  hand-built test set, a score, and the cost per task.
- **Writing:** a running log of building in public, plus the occasional
  tangent. New posts are also in the RSS feed at
  [`/rss.xml`](https://jaredaidenwolf.com/rss.xml), linked in the footer.
- **Uses:** the tools and environment I build with right now.
- **About:** a timeline of how I got here, from a dBase III baseball card
  database to AI engineering.
- **Contact:** how to reach me about a problem your team is facing.

## Stack

- [Astro](https://astro.build) 5.16.7, static output, with MDX and the
  sitemap integration, plus `@astrojs/rss` for the feed
- The [Case](https://github.com/erlandv/case) theme by Erland, heavily
  customized (see below)
- Node 24, pinned in `.tool-versions` (asdf) and `.node-version` (the
  Cloudflare build image)
- Cloudflare Workers with static assets for hosting

Astro is pinned at 5.16.7 on purpose: on Astro 7, `astro check` fails, and
`npm run build` runs `astro check` before every build. `CLAUDE.md` records
when to revisit that.

## Running it locally

```bash
cp .env.example .env   # then fill in your own values
npm install
npm run dev            # http://localhost:4321, with hot reload
npm run build          # astro check && astro build -> dist/
npm run preview        # serve the production build
```

Site settings (name, title, URL, email, and social links) live in `.env`,
which is gitignored. A production build needs the same values set as build
variables.

## Deploying

The site runs on Cloudflare Workers with static assets, deployed by Workers
Builds from this repo:

- `wrangler.jsonc` points Wrangler at `dist/` and serves `404.html` for
  unknown paths. It has no `main` field, because there's no Worker code, and
  it has to stay in the repo: without it, `wrangler deploy` auto-configures
  the Cloudflare adapter.
- Cloudflare runs `npm run build`, then `npx wrangler deploy`, using the
  Wrangler version pinned in `package.json`.
- Every push to `main` deploys to production. Pushes to other branches build
  a preview, listed under the Worker's Previews.
- The `.env` values are set as **build** variables (Settings → Build → Build
  variables and secrets), not the Worker's runtime variables. The theme bakes
  them into the HTML at build time.

To check the config without deploying (no Cloudflare login needed):

```bash
npm run build
npx wrangler deploy --dry-run
```

## Where things live

| Path | What it holds |
|---|---|
| `src/content/` | Content collections: `projects`, `writing`, `journey`, `uses`, and `decisions` (hidden until the first entry) |
| `src/data/about.md` | The closing section of the About page |
| `src/config.ts` | Navigation and social links |
| `src/pages/rss.xml.js` | The RSS feed: published posts only, newest first |
| `src/pages.config.ts` | Each page's title, description, and intro |
| `src/styles/global.css` | Color tokens for the navy dark mode and tinted light mode |
| `src/plugins/rehype-external-links.mjs` | Opens external links in Markdown and MDX in a new tab |
| `scripts/generate-brand-images.mjs` | Builds the JAW monogram favicons and the link-preview image |

## Writing a post

Add an `.mdx` file to `src/content/writing/` with `draft: true` in its front
matter. Drafts show in `npm run dev`, marked "Draft ·", and production
builds leave them out. The RSS feed never includes drafts, not even in
`npm run dev`. Set `draft: false` to publish, and the post joins the feed on
the next deploy. Add `featured: true`
to show the post on the home page, under the featured case study. Only the
newest featured post appears there.

## Changes from the Case theme

Case is a strong starting point for a case-study-first portfolio. This site
changes it in a few ways, among others:

- My name in the header as the home link, and a rewritten home page, About
  timeline, and page copy
- A navy dark palette and a navy-tinted light palette, with text colors
  checked against the 4.5:1 contrast minimum
- About and Journey merged into one timeline page, with an optional
  year-only date for early entries
- Speaking and testimonials removed, and decision records hidden until the
  first one is published
- Fixes for an empty Writing page that 404'd, dates that shifted with the
  build machine's time zone, and drafts that couldn't be previewed locally
- A featured post card on the home page, set with `featured: true` on a post
- An RSS feed, with an autodiscovery tag on every page and a link in the
  footer
- Live-site and code buttons on case studies, from the optional `url` and
  `repo` fields
- Footnotes, list spacing, link underlines, and external links that open in
  a new tab

`CLAUDE.md` keeps the full log of what changed and why. The theme's own
documentation is still in `docs/`, for reference.

## Credits and license

Built on [Case](https://github.com/erlandv/case) by Erland, which is
MIT-licensed. Its license is in `LICENSE`. The writing, case studies, and
other content on the site are © Jared Aiden Wolf, all rights reserved.
