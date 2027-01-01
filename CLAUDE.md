# jaredaidenwolf.com

Jared Wolf's personal site and blog. It's an Astro site using the Case theme
(erlandv/case), with source on GitHub, deployed to Cloudflare Workers with
static assets.

@AGENTS.md

## Source documents (read-only)

- **Setup guide:** `/Users/jaredaidenwolf/Obsidian/ai-engineering/jaredaidenwolf.com/website-and-blog-technical-setup-guide.md`
  (Prerequisites, Steps 1–11, then reference sections and Common Gotchas).
  It was checked and tested on 2026-12-13.
- **Planning doc:** `/Users/jaredaidenwolf/Obsidian/ai-engineering/jaredaidenwolf.com/website-and-blog-planning.md`
  covers content and positioning. Read it when a step needs copy, such as the
  About page, nav, or page intros.

Both files live in Jared's Obsidian vault. **Never edit them.** If one is
wrong or out of date, tell Jared. Record the difference in the
"Progress and deviations" section below, because the guide itself can't be
corrected here.

## Stack decisions (keep these)

- **Astro + Case theme**, locked at **Astro 5.16.7** by the theme's
  `package-lock.json`. Don't run `npx @astrojs/upgrade` and don't move to a
  new major. The guide's 2026-12-13 decision was to launch on 5.16.7, because
  `astro check` fails on Astro 7, and `npm run build` is
  `astro check && astro build`. Revisit only if one of these happens: a new
  `@astrojs/check` release passes on Astro 7, or Case releases a version that
  targets Astro 6 or 7. If either happens, tell Jared instead of upgrading.
- **Node 24** via asdf, pinned in both `.tool-versions` (for asdf) and
  `.node-version` (Cloudflare's build image reads this file, not
  `.tool-versions`). Node 24 matches the default major version in Cloudflare's
  build image.
- **GitHub** for source. **Cloudflare Workers with static assets** for hosting,
  using `wrangler.jsonc` with no `main` field. Cloudflare Pages is only the
  guide's fallback.

## Ground rules

- Work through the guide **one step at a time**. For each step: say what you
  plan to do, make the changes, and run the guide's checks. Then summarise what
  changed and how it differed from the guide, and **stop** so Jared can review
  and commit.
- **Don't commit, push, or open PRs** unless asked. Don't install tools, or
  create accounts or services (GitHub repo, Cloudflare Worker, DNS), without
  asking.
- **Watch for version drift.** Before following the guide's commands, check
  the current docs for: Node and asdf, `create-astro` and Astro, the Case
  theme, `@astrojs/rss`, Wrangler and Workers static assets, and Cloudflare's
  build image (its default Node version). When the docs and the guide
  disagree, follow the docs and log the change. Verify every claim the guide
  tags `^[guess]` before relying on it.
- This is a portfolio piece Jared will discuss in interviews. When a choice
  isn't obvious, give the reason in a sentence.

## How to run things

```bash
npm run dev       # http://localhost:4321, hot reload
npm run build     # astro check && astro build -> dist/
npm run preview   # serve the production build
```

- asdf picks Node 24 from `.tool-versions` inside this folder. Outside it,
  Jared's global default is 22.22.2, which is below `create-astro`'s minimum
  of 22.23.4.
- Homebrew libvips is visible to `pkg-config` on this machine. If an
  `npm install` tries to compile sharp, use
  `SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm install`.
- Site settings live in `.env`, which is gitignored (Step 2). Cloudflare needs
  the same values as **build** variables, not runtime ones.

## CLAUDE.md and AGENTS.md

`create-astro` added `AGENTS.md`, the cross-tool file that Codex, Cursor, and
others read. Claude Code reads `CLAUDE.md`, so the two files split the work:

- `AGENTS.md` holds the generic Astro guidance: dev server commands and
  links to the docs. It's fixed for Astro 5.16.7, and it points other agents
  here for the project rules.
- `CLAUDE.md` (this file) holds the project rules and the deviation log. It
  pulls in `AGENTS.md` with the `@AGENTS.md` import above, so Claude reads both
  and nothing is duplicated.

## Progress and deviations from the guide

### Prerequisites — checked 2026-12-25

- asdf 0.20.2, with Node 24.24.0 and 22.22.2 installed (22.22.2 is the global
  default). npm 11.21.3 comes with Node 24. Also present: git 2.98.0, and gh
  2.108.0 logged in as `jaredaidenwolf` over SSH. Wrangler isn't installed
  globally; that's fine, because Step 9 adds it as a dev dependency. Docker
  is installed but not needed.
- Drift since 2026-12-13, none of which changes the plan:
  - Astro latest is 7.5.3 (the guide says 7.5.1).
  - Wrangler latest is 4.177.0 (the guide says 4.173.1).
  - asdf's docs site shows 0.20.3; the local install is 0.20.2.
  - Unchanged: `create-astro` 5.3.3 (Node ≥ 22.23.4), latest Astro 5.x
    5.18.2, `@astrojs/rss` 4.0.20, `@astrojs/check` 0.9.12, and Node
    24.24.0 as the latest 24.x.
  - Case theme: still v1.1.0, with no pushes since 2026-01-13.
  - Cloudflare build image: still defaults to Node 24.22.1 (preinstalls
    22.23.4 and 24.22.1) and reads `.node-version` / `.nvmrc`. No dated
    notice of a change.
  - **Neither upgrade trigger has fired**, so the project stays on 5.16.7.

### Step 1: Create the project — 2026-12-25

Done, with these differences from the guide:

- **Folder:** scaffolded into the existing empty
  `~/Projects/jaredaidenwolf.com` with
  `npm create astro@latest -- . --template erlandv/case --install --git --yes`,
  not `~/Code/jaredaidenwolf-com`. As a result, `package.json` is named
  `jaredaidenwolf.com`. That's harmless. The guide's Step 8 says the GitHub
  repo is `jaredaidenwolf-com`, but Jared created it as
  **`jaredaidenwolf/jaredaidenwolf.com`** (remote
  `git@github.com:jaredaidenwolf/jaredaidenwolf.com.git`). The Worker name is
  still to be decided at Step 9. Worker names can't contain dots, so
  `jaredaidenwolf-com` will probably stay.
- **Running under Node 24 before the pin existed:** `.tool-versions` didn't
  exist yet, so the scaffold ran with `ASDF_NODEJS_VERSION=24.24.0` set for
  that command only. That kept the global default unchanged.
- **sharp:** `SHARP_IGNORE_GLOBAL_LIBVIPS=1` was set before the install,
  because Homebrew libvips 8.19.0 is visible to `pkg-config`. That's the
  guide's documented failure condition. The install used sharp's prebuilt
  binary (bundled libvips 8.17.3).
- **Git:** `create-astro` didn't just run `git init`. It also made an
  **initial commit** (`14fc30a "Initial commit from Astro"`) on a branch
  already named `main`. Step 8's `git branch -M main` is therefore a no-op.
  The pin files, the `AGENTS.md` fix and this file went in a second commit.
- **New warning:** `create-astro` 5.3.3 now prints "Third-party template
  detected. Installing dependencies may run lifecycle scripts." The guide
  doesn't mention it. It's expected for erlandv/case.
- **Installed versions:** these match the guide: astro 5.16.7, sharp 0.34.5,
  typescript 5.9.3. `@astrojs/check` is locked at 0.9.6; latest is 0.9.12.
- **Pin:** `.tool-versions` says `nodejs 24.24.0` and `.node-version` says
  `24`, exactly as the guide specifies. The two files differ on purpose:
  asdf needs an exact version, and Cloudflare gets the major version and uses
  its preinstalled 24.22.1.
- **`AGENTS.md`:** confirmed that `astro dev --help` in 5.16.7 has no
  `--background` option. Replaced that section with `npm run dev` plus a note
  about the version, and added a pointer to this file.
- **Not in the guide:** `npm audit` reports 34 advisories (2 critical,
  26 high, 4 moderate, 2 low). Most are in build-time tooling (vite, rollup,
  the language server). The fixes for the `astro`, `@astrojs/mdx`, and `sharp`
  advisories need major upgrades, which conflict with the 5.16.7 lock. Nothing
  has been changed yet. Decide before launch whether to run a non-breaking
  `npm audit fix` or `npm update` (within 5.x), followed by a rebuild.
- **Astro 7 re-test, 2026-12-25:** repeated the guide's test on a throwaway
  copy, not in the project, with astro 7.5.3, `@astrojs/mdx` 8.2.1,
  `@astrojs/sitemap` 3.7.8, `@astrojs/check` 0.9.12 and TypeScript 5.9.3.
  The result is the same as on 2026-12-13: `astro build` works (34 pages),
  but `astro check` crashes with `convertToTsx is not a function`, so
  `npm run build` would fail. The 5.16.7 decision stands.

### Step 2: Configure the site — 2026-12-25

Done. `.env` was copied from `.env.example` and filled in. It's gitignored,
which `git check-ignore` confirms.

- **Values:**
  - `SITE_URL=https://jaredaidenwolf.com`, `SITE_LANGUAGE=en`.
  - Author: "Jared Aiden Wolf", title "Full-Stack Developer", email
    `jared@jaredaidenwolf.com`, location "Western Massachusetts".
  - Social: GitHub `jaredaidenwolf` and LinkedIn `in/jaredaidenwolf/`.
    Twitter is cleared, as the guide says; Mastodon and Bluesky are empty
    (hidden).
  - `SITE_TITLE="Jared Aiden Wolf"`. `SITE_DESCRIPTION` and `SITE_AUTHOR_BIO` were
    drafted from the planning doc's About TL;DR.
- **Choices the guide leaves open:**
  - Jared chose the title "Full-Stack Developer" (his current role). The
    guide's About description says "Back-end developer". The title is
    written without proper nouns because `index.astro` lowercases it into
    "I'm Jared Aiden Wolf, full-stack developer…".
  - `SITE_TITLE` is just the name. It's used for `og:site_name` and as the
    fallback page title.
  - **Name: "Jared Aiden Wolf", not the guide's "Jared Wolf"** (Jared's
    call, 2026-12-25; it matches the domain). The guide and planning doc
    still say "Jared Wolf" in places that later steps copy from: the RSS
    `title` and the `<link rel="alternate">` title in Step 11, and "I'm Jared
    Wolf" in the About draft (Step 6). Use "Jared Aiden Wolf" in all of them
    unless Jared says otherwise.
- **Theme details the guide doesn't mention:**
  - `SITE_AUTHOR_LOCATION` isn't used anywhere in the theme.
  - `SITE_AUTHOR_BIO` appears only in the JSON-LD structured data, not on
    any page.
  - The email is published as a `mailto:` link on /contact/.
- **Check, not required by the guide:** `npm run build` gave 0 errors and
  0 warnings, with 34 pages built. There are no "Your Name", `example.com` or
  `username` placeholders left in `dist/`. The canonical URL, sitemap,
  title, social links, and `mailto:` all use the new values.
- **Left for Step 5:** the home intro still ends "…focused on building
  systems that move real business metrics". That text is hard-coded in
  `src/pages/index.astro`, not in `.env`, so it needs rewriting with the page
  copy.

### Step 3: Run locally — 2026-12-25

Done, matching the guide. Jared had already started `npm run dev` himself,
so no second server was started. The check was run against his server
(PID 14078):

- It listens on `http://localhost:4321` (IPv6 `[::1]`), and runs on
  `~/.asdf/installs/nodejs/24.24.0/bin/node`, which confirms asdf picks up
  `.tool-versions`.
- It started at 13:42, after the last `.env` edit at 13:41, so it's serving
  the current values. (Unverified whether the dev server picks up `.env`
  edits without a restart; to be safe, restart it after editing `.env`.)
- `/`, `/contact/`, `/writing/`, and `/projects/` return 200. `/about/`
  returns 404, as expected, because the page is added in Step 6. The home
  page serves the Step 2 values: "Jared Aiden Wolf · Full-Stack Developer",
  GitHub, LinkedIn, and the `mailto:` link.
- **Found:** the home page shows the theme's sample **testimonials**, from
  `src/content/testimonials/`, including links to fictional LinkedIn
  profiles (`sarahchen`, `michaelrodriguez`). The planning doc says
  testimonials are out of scope, so remove that section from the home page,
  or empty the collection, in Step 5 or 7. Either way, check the build still
  passes.

### Step 4: Project structure — 2026-12-25

The guide's map matches the scaffold. Step 4 changes no files. Details the
map leaves out:

- **Expected and still missing:**
  - `src/data/` (added in Step 6), `wrangler.jsonc` (Step 9) and
    `src/pages/rss.xml.js` (Step 11).
- **Present but not in the map:**
  - `src/env.d.ts`, `tsconfig.json`, `README.md`, `LICENSE`, `.env.example`.
  - `src/pages/404.astro`, which Step 9's `not_found_handling: "404-page"`
    relies on.
  - `src/pages/robots.txt.ts`, which allows everything and points to
    `/sitemap-index.xml`.
- **`src/assets/` holds only `.gitkeep`.** There are no theme images in it;
  the guide's map says it has some.
- **Sample content:**
  - projects 8, decisions 6, journey 9, writing 10, speaking 6,
    testimonials 2, uses 1 (`my-setup.mdx`, the `tools` category only).
- **Decision, 2026-12-25 (Jared): keep `/uses` and show it in the nav.**
  This departs from both the guide (Step 4's map and Step 5's launch nav)
  and the planning doc (its Site Structure table, and the Launch Checklist
  nav). Jared's tool list is close to the sample, so it's cheap to launch.
  - How the page works: `uses.astro` groups entries by `category` (`tools`,
    `stack`, `environment`), with one `.mdx` file per category. Each file has
    `items: [{ name, description, url? }]` and an `order`.
  - What's needed: rewrite `my-setup.mdx` (VS Code, iTerm2, Obsidian,
    Postman, TablePlus) with Jared's real tools. Optionally add `stack` and
    `environment` files. Rewrite the `uses` copy in `pages.config.ts`.
    Speaking stays hidden.
- **Found: "hidden" doesn't mean gone.** Taking a page out of `nav` doesn't
  stop Astro building it. The current sitemap lists `/speaking/` and all
  sample decisions, projects, and posts. To keep Speaking off the live site,
  deleting its sample entries isn't enough, because `/speaking/` would still
  build as an empty page in the sitemap. Remove `src/pages/speaking.astro`,
  or exclude it from the sitemap. `/decisions/` has the same problem until
  its first real entry. Decide in Step 5.
- **Found: `public/og-image.png` is the theme's promo image** ("Case-Study-First
  Portfolio Theme for Astro"). It's the preview image for every shared link,
  including LinkedIn, the main channel in the planning doc's Sharing plan.
  The guide's Step 5 covers the favicon and photo but doesn't name this file,
  though `docs/02-configuration/configuration.md` lists it (1200×630). The
  `favicon*` files and `apple-touch-icon.png` are the theme's too. Replace
  them all in Step 5.

### Step 5: Customize the basics — 2026-12-25

Done, apart from colors and type, which the guide leaves until after launch.
Jared's decisions are marked (Jared). The sample content stays until Step 7.

- **Nav (`src/config.ts`):** Projects, Writing, Journey, Uses, Contact.
  - This is the guide's launch nav plus Uses (Jared, Step 4).
  - About is left out until Step 6, which adds it before Contact.
  - Decisions and Speaking are out. Comments in the `nav` array say why.
- **Speaking: page deleted (Jared).** `git rm src/pages/speaking.astro`, and
  its `pagesConfig.speaking` entry was removed too.
  - The `speaking` collection and `TalkCard.astro` stay. They're unused,
    and harmless if left alone.
  - The sample talks are deleted in Step 7.
  - To bring Speaking back, restore the page from git history or from the
    theme repo.
- **Decisions: hidden until the first real entry (Jared).**
  - `/decisions/` still builds, but it's out of the nav and out of the
    sitemap. `astro.config.mjs` now passes `sitemap({ filter })` with a
    `HIDDEN_SECTIONS = ['/decisions/']` list. Checked against the current
    `@astrojs/sitemap` docs: `filter(page)` receives the full URL.
  - **To launch Decisions:** add the nav link, empty `HIDDEN_SECTIONS`, and
    restore the home page's Recent Decisions section from the theme. The
    section's CSS is still in `index.astro`.
- **Home page (`src/pages/index.astro`).** The guide misses this file: its
  copy is hard-coded here, not in `pages.config.ts`. Changes:
  - **Rewritten from the planning doc** (the About draft and its
    positioning), as a draft for Jared to edit:
    - Hero: "I build systems that handle complexity / so the people using
      them don't have to."
    - The subline about six projects, built in public.
    - The intro paragraphs.
    - "Problems I Enjoy Solving".
    - The closing CTA.
  - **Hero buttons:** "Read the Write-ups" → `/writing` and "About Me" →
    `/about`. The planning doc says Home should link to About, so
    `/about` 404s until Step 6.
  - **Removed:** the Recent Decisions section, the decisions query, and
    `<Testimonials>` with its import. Testimonials are out of scope in the
    planning doc. The `testimonials` collection and its sample files go in
    Step 7.
  - **Gotcha:** HTML comments (`<!-- -->`) in `.astro` markup are shipped
    to the browser. Use `{/* */}` for notes that shouldn't be public.
  - **Still to do in Step 7:** the hero's right column shows featured
    projects (`featured: true`). Until the Epic Collection Guide case study
    exists, it shows samples, or nothing once they're deleted. Check the
    layout then.
- **Page copy (`src/pages.config.ts`):** rewrote the title, description, and
  intro for home, projects, decisions, journey, writing, uses, and contact.
  - Sources: the planning doc's Site Structure, write-up template, and About
    draft, plus the guide's RSS description.
  - The Writing description reuses that RSS description. The Contact
    page's hard-coded "I read every email…" line was kept.
- **Images: theme branding replaced (Jared chose a monogram).**
  - New `scripts/generate-brand-images.mjs` uses the theme's own `sharp` to
    write all the files below. Re-run it after changing the name, title, or
    tagline.
  - `favicon.svg`: a "JAW" monogram, white strokes on `#0a0a0a`, with a
    blue (`#3b82f6`) bar. The letters are drawn as paths, not font text.
  - The PNGs: favicon 16, 32, 192, and 512; `apple-touch-icon.png` at 180;
    `og-image.png` at 1200×630. The preview card shows the monogram, the
    name, "Full-Stack Developer · AI engineering, built in public", and the
    domain.
  - `site.webmanifest`: name "Jared Aiden Wolf", short name "JAW", and the
    new description.
  - **No photo:** the guide's "favicon and photo" item doesn't fit this
    theme, which has no photo slot. `configuration.md` lists only the icons
    and `og-image.png`.
- **Check:** `npm run build` gave 0 errors, 0 warnings, and 0 hints, with 33
  pages built (34 before, minus `/speaking/`).
  - Built nav: Home, Projects, Writing, Journey, Uses, Contact.
  - The sitemap has no `/speaking/` or `/decisions/` entries.
  - The built home page has no testimonials or decisions markup.
  - `og:image` is `https://jaredaidenwolf.com/og-image.png`.

### Step 6: About page — 2026-12-25

Done, following the guide's recipe. **Deviation (Jared): About and Journey
are merged into one page at `/about`.** The About draft and the Journey
timeline tell the same career story; the planning doc even sources Journey
entries from the About page. The prose carries the story, the timeline
lets a reader scan dates and skills, and the nav loses an item. The site
isn't live, so `/journey` needs no redirect.

- **`src/data/about.md`:** the planning doc's About "Draft — v2 (December
  2026)", copied with three changes:
  - "Jared Wolf" became "Jared Aiden Wolf" (Step 2's name decision).
  - The bold section labels became `##` headings, so `.prose h2` styles
    apply.
  - The `*[link: See my work → / Get in touch →]*` placeholder became links
    to `/projects` and `/contact`.
  - The note about where the copy came from is YAML frontmatter, not an
    HTML comment, because comments ship (see the Step 5 gotcha).
- **`src/pages.config.ts`:**
  - Added `about`, with the guide's entry adjusted to "Full-stack
    developer… building toward forward deployed engineering", not
    "Back-end developer… AI engineering". That matches Step 2's title and
    the About page's goal.
  - `journey` now supplies only the timeline section's heading and intro.
    The intro was rewritten, since the prose above already tells the story.
- **`src/pages/about.astro`:** the guide's code (`PageLayout`, `SEO`,
  `<div class="prose"><Content /></div>`), plus a `<section id="journey">`
  with the timeline code moved from the old `journey.astro`.
  - Entries are sorted newest first and rendered with `TimelineEntry`.
  - The section is skipped entirely if there are no entries.
  - The entry's rendered body is named `EntryContent`, so it doesn't clash
    with the About `Content` import.
- **Deleted `src/pages/journey.astro`.** The `journey` collection and
  `TimelineEntry` stay.
- **Nav:** Projects, Writing, Uses, About, Contact. The home page's "Read my
  journey" link now goes to `/about#journey`. The hero's "About Me" button
  went to `/about` already.
- **Check, matching the guide's 2026-12-13 test:** `npm run build` gave
  0 errors, 0 warnings, and 0 hints, with 33 pages built.
  - `/about/` renders with title "About | Jared Aiden Wolf", canonical
    `https://jaredaidenwolf.com/about/` and the new description.
  - It shows as the active nav item.
  - The About sections appear as `##` headings, followed by the Journey
    section with 9 entries.
  - The sitemap has `/about/` and no `/journey/`.
  - The only HTML comments in the output are the theme's own, in `<head>`.
- **For Step 7:**
  - The 9 sample Journey entries have long MDX bodies full of `##`
    headings, which make `/about` very long.
  - Write real entries as a title, a one-line `description`, and `skills`,
    usually with no body, so the timeline stays a quick scan under the
    prose.

### Step 7: Add content — 2026-12-26

Done for this thread. The two posts are being drafted in their own threads
and worktrees, on branches `post/kickoff` and
`post/epic-collection-guide-launch` (Jared asked for separate threads to
iterate in).

- **Sample content deleted:** `git rm` of every tracked sample in projects
  (8), decisions (6), journey (9), writing (10), speaking (6) and
  testimonials (2). The `uses` sample became `uses/tools.mdx` (renamed and
  rewritten).
  - An untracked draft,
    `src/content/writing/sanderson-magic-systems-api-design.mdx`, appeared in
    this checkout during the step. It came from a separate thread ("Sanderson
    magic as API design"), not this one, so it was left untouched. As a
    draft, it's left out of production builds.
  - **Moved, 2026-12-31:** the draft now lives in its own worktree, on
    branch `post/sanderson-magic-api-design`, like the other two posts.
    It's no longer in the main checkout.
- **Empty collections need a `.gitkeep`:** without the folder, the glob
  loader warns "base directory does not exist", and git doesn't track empty
  folders, so Cloudflare would hit that too. Added to `decisions`,
  `speaking`, `testimonials`, and `writing`. Two informational messages
  remain:
  - The loader prints "No files found matching" for the three collections
    with no entries.
  - `getCollection` prints "The collection "decisions" does not exist or is
    empty" while rendering `/decisions/` and the case study, which queries
    decisions for its related links.
  - Neither is a warning: `astro check` reports 0. They go away with each
    collection's first entry.
- **Theme fixes (Jared approved):**
  - **`/writing/` 404'd with no published posts.** `[...page].astro` built
    `Math.ceil(posts / 5)` pages, which is zero pages for zero posts, so the
    nav link and the home button pointed at a 404. It's now
    `Math.max(1, …)`, so the page shows its "No articles published yet"
    message.
  - **Dates could shift by a day or a month.** Dates are stored as UTC
    midnight, and all 7 `Intl.DateTimeFormat` calls formatted them in the
    build machine's time zone. A local (New York) build showed `2023-01-01`
    as "December 2022"; Cloudflare's build (UTC) showed "January 2023".
    Added `timeZone: 'UTC'` to each one.
  - **Drafts show in `npm run dev` only.** The theme filtered on
    `draft === false` everywhere, so the guide's "preview the draft locally"
    workflow (Reference: Publishing a Post) didn't work. Both writing routes
    now use `import.meta.env.DEV || data.draft === false`. `ArticleCard`
    takes a `draft` prop and prefixes the date with "Draft ·". Production
    builds still exclude drafts (checked: the Sanderson draft isn't in
    `dist/`).
- **Journey (`src/content/journey/`):** 6 short entries, each with a title,
  a one-line `description`, and `skills`, with no body except Hack Reactor.
  - Hack Reactor's full curriculum list, from Jared, is in its body, which
    the timeline shows as an expandable section. Its `skills` keep 7
    highlights.
  - RNC is folded into the WTC entry, because they ran at the same time
    (Jared).
  - **Dates (Jared, 2026-12-27):**
    - Litigation support: October 1995. That's Jared's best estimate; he
      isn't sure of the month.
    - WTC: December 2006.
    - DPM: January 2018.
    - Hack Reactor: September 2022 to February 2023. The schema takes one
      date, so the entry shows the start, and the description gives the
      range. The file was renamed `2022-hack-reactor.mdx`.
    - Swiftkick: April 2023.
    - Curriculum: 2026-12-12, from the planning doc.
    - The timeline shows month and year. Each file's YAML comment records
      where its date came from. Comments in front matter don't ship.
- **Uses:** three files, in tools → stack → environment order.
  - **tools:** Claude Code, Codex, T3 Code, Obsidian, TablePlus, OrbStack,
    Postman.
  - **stack:** Rails, JavaScript, PostgreSQL, Python/FastAPI, Astro,
    Cloudflare Workers, Railway, Heroku, and Cloudflare Pages/GitHub Pages.
    Hosting went in `stack`, because the schema has only three categories.
  - **environment:** macOS, zsh, asdf, Homebrew, Docker, and Jared's own
    `laptop` fork and `dotfiles-local`, both public. They were chosen over
    the thoughtbot originals because they're his actual setup; each
    description credits thoughtbot.
  - `uses.astro`'s Environment description changed from "Hardware and
    workspace setup" to fit a software list.
  - Every URL was checked to return 200, except postgresql.org, which timed
    out for curl. That's the canonical URL.
- **Epic Collection Guide case study:** Phase 0 is live (Jared), so
  `projects/epic-collection-guide.mdx` was added with `status: ongoing`,
  `featured: true` and `order: 1`.
  - Written from the vault's ECG wiki page, the Phase 0 build notes, and the
    Track B overview.
  - The metrics are from the build notes: 595 volumes in 96 series, 719
    creators with 2,657 credits, covers for 576 volumes.
  - No affiliate links: there aren't any (Jared).
  - **New optional `url` field on projects** (`src/content.config.ts`),
    shown as a link (hostname ↗) in the case study's meta line
    (`src/pages/projects/[slug].astro`).
    - Jared wanted the URL linked. The overview front matter is rendered as
      plain text, so a Markdown link there would show literally. The MDX
      body renders at the bottom of the page, which is too late for the
      live-site link.
    - The field works for any future project with a demo.
  - The case study is a draft to reconcile with the launch post. The planning
    doc publishes it alongside post 2.
- **Home page:** the hero's right column shows the case study, so the
  full-width hero proposed for an empty column wasn't needed and wasn't
  built.
- **Check:** `npm run build` gave 0 errors, 0 warnings, and 0 hints, with
  9 pages built.
  - The sitemap lists `/`, `/about/`, `/contact/`, `/projects/`,
    `/projects/epic-collection-guide/`, `/uses/`, and `/writing/`.
    `/decisions/` builds but stays filtered out.
  - `/about` shows 6 entries, newest first, with correct months.
  - `/writing/` shows "0 articles" and its empty-state message.
  - `/uses` shows 3 sections and 23 items.
- **Theme wording:** the page stats don't handle singulars, so they read
  "1 projects · 1 featured" and "1 articles". Left as is.
- **Repo visibility:** `jaredaidenwolf/jaredaidenwolf.com` and
  `jaredaidenwolf/epic-collection-guide` are both private. Jared will make
  both public before launch.
- **About copy updated (Jared):** "That was in 2023" became "That was in
  September 2022", and "at Swiftkick since" became "since April 2023", so
  the prose matches the timeline. The planning doc's About draft (read-only)
  still says 2023, and its note calls that year "confirmed".

### Pre-launch content pass — 2026-12-28

Not a guide step: Jared is reworking the content before Step 9 (deploy).

- **Social labels:** the theme built them from the config key, so the
  footer and `/contact` showed "Github" and "Linkedin". A `socialLabels` map
  in `src/config.ts` now supplies the display names for both.
- **Home hero (`src/pages/index.astro`):**
  - The name line ("Jared Aiden Wolf · Full-Stack Developer") moved above
    the headline as an eyebrow, with the same style. The nav has no name or
    logo, so this line is what says whose site it is.
  - New headline (Jared chose it from four options): "Find where the
    process breaks. Build the fix. / Then prove it worked." It describes
    the forward deployed method, echoing the About page's "finding where it
    breaks". The subline brings in the AI and gives the proof: "I'm
    building six AI engineering projects in 34 weeks, in public. Each one
    ends the same way: a hand-built test set, a score, and what every task
    costs to run."
  - The old headline ("I build systems that handle complexity…") is the
    About page's through-line. It's gone from the hero, but the About page
    still has it.
  - Spacing: the eyebrow sits 1rem above the title, and the subline's
    bottom margin went from 1.5rem to 2rem, matching the gap the name line
    used to leave above the buttons.
- **Home intro (Jared chose from four options):** the second sentence now
  ends "…building and maintaining the data systems behind large cases,
  including the World Trade Center litigation, where every record had to hold
  up." The old
  ending ("where an error wasn't a bug for the next sprint") left readers to
  guess what an error was. The WTC case is in the Journey timeline. The
  second paragraph became "putting AI to work inside real teams, and
  measuring whether it actually helps", because "finding where it breaks…
  building the tool that fixes it" repeated the new headline.
- **"Forward deployed" removed from the public copy (Jared):** the term is
  everywhere right now and can read as a buzzword. It names a job type,
  not a skill, and clients don't search for it. The site describes the
  method instead. Changed: home intro paragraph 2 ("Now I'm bringing AI
  into that kind of work: building it into how real teams operate…"; first
  drafted as "putting it inside real teams' processes", changed so
  "process" isn't on the page three times), the About description in `pages.config.ts`,
  the About TL;DR and body in `src/data/about.md`, and `SITE_AUTHOR_BIO` in
  `.env` (gitignored; use the new value for Cloudflare's build variable in
  Step 9). Kept on purpose: the Contact description's "forward deployed
  roles", so people hiring for that title still feel welcome. The planning
  doc (read-only) still uses the term; it's Jared's to update.
- **"Problems I Enjoy Solving" (Jared chose from two options):** the
  dot-separated line became a `<ul>` of five problems, one per line with a
  muted dash, so they scan:
  processes that only one person remembers, data that has to be right the
  first time, unmeasured AI features, internal tools people work around, and
  documentation nobody reads until something breaks. The old items were
  mostly activities, not problems; the first repeated the headline; and
  "Cataloging things that probably didn't need cataloging" was cut (Jared).
- **"Let's Work Together":** the line became "If something on this page
  sounds like a problem your team is facing, I'd like to hear about it."
  The old question repeated the headline. The new line invites project
  and consulting work without mentioning job hunting, because Jared's
  current employer will see the site. "Get in Touch" is now the primary
  button and comes first, since contact is this section's main action.
- **Hero button:** "Read the Write-ups" became "Follow Along" (Jared). It
  picks up "in public" from the subline above it. It still links to
  `/writing`, which shows its empty state until the kickoff post is
  published, so publish that post by launch.
- **Projects page (`pages.config.ts`):**
  - Intro (Jared chose from three options): "Each case study follows the
    same arc: what was broken, what I built, and how I know it worked. For
    the AI projects, that proof is a hand-built test set, a score, and the
    cost per task." It follows the home headline's structure. The old intro
    promised an eval score for every project, which the Epic Collection
    Guide, the only case study at launch, doesn't have. It also repeated
    the home subline.
  - Description: "Case studies of what I've built…". The old one described
    six AI projects that don't exist yet.
  - Intro, third sentence (Jared): "The Epic Collection Guide runs
    alongside them: a live product where each AI technique gets tried on
    real data, starting from a version with no AI at all." Without it, the
    only card on the page was a comics catalog under copy about eval
    scores. The sentence explains its role: it's where the curriculum's AI
    features land, and it launched with no AI.
- **Case study live-site link moved (Jared):** Step 7 put the link in
  the meta line under the title (status, role, year, reading time), where
  it broke how the row reads. The `url` field stays, and is now used in
  two places:
  - A "Visit the live site ↗" button under the outcome summary. It copies
    the home page's `.btn-primary` style, because Astro scopes styles to
    each page, so the home page's class isn't available here.
  - The hostname is linked where it appears in the overview.
    `[slug].astro` splits the overview text on the hostname and inserts
    the link. The overview stays plain text, with no HTML or Markdown in
    the content. A project whose overview doesn't mention its hostname
    gets just the button.
  - Both open in a new tab.
- **Writing page intro (Jared chose from three options):** "A running log
  of building in public: what I'm working on, what broke along the way,
  and what I learned from it, plus the occasional tangent. The finished
  results live on the Projects page; this is how they got made." The old
  intro called every post a project write-up. The first posts (kickoff,
  the Epic Collection Guide launch, and the Sanderson essay) aren't, and
  the old wording overlapped the Projects page's arc. "Plus the occasional
  tangent" makes room for posts like the Sanderson essay.
- **Writing page title, description, and count (Jared):**
  - The title is now "Writing - Building in Public" (it was "Project
    Write-ups").
  - The description is now "Notes from building six AI engineering
    projects and the Epic Collection Guide in public…".
  - The count line says "1 article" for a single post. The "Showing
    1–5 of N articles" form only appears with more than one page, so N is
    always above 1 there.
  - The Projects page count got the same fix: "1 project · 1 featured",
    not "1 projects". That closes the singulars note from Step 7.
- **Uses page:**
  - Intro (Jared chose from three options): "What I build with right now.
    AI coding agents do much of the typing; the rest of this list is how I
    steer them, check their work, and ship it." The old intro promised an
    editor and terminal the list didn't have, and a "why" for every item.
  - Tools: added Rex (Superlogical's terminal, from the makers of Ghostty;
    in invite-only beta), which was missed in Step 7. T3 Code's description
    now says it replaced Jared's editor.
  - **Tech Stack section removed (Jared):** `stack.mdx` deleted. Each case
    study lists its own stack, backed by the work, and a framework list
    reads like a résumé and goes stale as the curriculum changes stacks.
    Rails, which no case study shows yet, is still on the About page.
    `uses.astro` is unchanged: it skips empty categories, so restoring
    `stack.mdx` brings the section back. The title and description no
    longer mention a stack.
- **Oxford comma, everywhere, always (Jared):** every list of three or
  more uses the serial comma. A pass over the site's content added it in
  11 places: the case study (four), Uses (two), About (two),
  `pages.config.ts` (two, in the Journey copy), and the brand-image
  script's console message. Lists with no "and" or "or" (such as "Concordance,
  Summation, Ringtail…") need no change. Not touched: the post drafts
  from other threads, and the planning doc (read-only).
  The earlier entries in this log got the same fix (24 lists).
- **Uses, `laptop` (Jared):** Jared no longer uses his fork. The entry now
  links thoughtbot's original (github.com/thoughtbot/laptop) and says he
  uses it as is, with dotfiles-local on top. `dotfiles-local` is still his own repo. This replaces the
  Step 7 note about the fork.
- **Contact page:**
  - Description: "Get in touch about a problem your team is facing or
    building something together." "Forward deployed roles" came out,
    because Jared's employer will see the site (the same reason as the
    home page's closing line), and "AI engineering" came out as redundant.
    The term no longer appears anywhere in the site's copy.
  - New line above the email address: "Tell me what's breaking, who it
    affects, and what you've tried so far." The home page's closing line
    sends people here, and this tells them what to write. A new `.prompt`
    style puts it between the heading and the address.
  - HTML comments: the two on Contact and the two in the home page's
    lower sections are now `{/* */}`, so they don't ship. Correction to
    Step 6: the build ships more theme comments than the ones in `<head>`.
    Jared asked for those to go too: the remaining 20 body comments (home
    page 5, case study page 11, post page 3, 404 page 1) are now
    `{/* */}`. A scan of `dist/` finds no HTML comments after `</head>`.
    The comments inside `<head>` (SEO tags, favicon, theme script) still
    ship, which is normal.
- **About page restructured: the timeline is the page (Jared).** The
  1,400-word essay came before the timeline, so most readers would never
  reach it. Now:
  - The intro is the old TL;DR plus "Here's how I got here.", in
    `pagesConfig.about.intro`, shown as the page intro like the other
    pages. `pagesConfig.journey` was removed, because nothing uses it now.
  - The timeline runs oldest first (Jared), so it reads as a story. The
    best parts of the essay moved into the entries. Each description has
    the main detail, and the longer stories are in "Read more" bodies.
  - New entries: "It started with baseball cards" (1988, with BASIC; Jared
    gave the year) and "Launched the Epic Collection Guide" (2026-12-25,
    linking to the case study and the site).
  - The WTC entry title is now "World Trade Center litigation", matching
    the home page. Hack Reactor leaves out the story about Jared's dad
    (Jared).
  - `src/data/about.md` holds only "The rest of it" (personal interests)
    and the links, after the timeline.
  - Cut: "What I'm building toward" (the home page covers it), the
    paragraph on planning and documentation, and the opening "Somewhere
    between…" paragraph. The planning doc keeps the full draft.
  - Visible text went from about 1,400 words of essay plus the timeline to
    about 545 words, or 914 with every "Read more" open.
  - **Theme addition:** an optional journey field,
    `datePrecision: 'month' | 'year'`, default `'month'`. `TimelineEntry`
    leaves the month out for `'year'`, so 1988 doesn't show as "January
    1988".
  - Home: "Read my journey" now links to `/about`, because the timeline is
    at the top.
  - Jared's edits after review: the intro drops "Will catalog
    anything." and "Has opinions about dragons" (dragons are still in "The
    rest of it"). Baseball cards spells out
    *Beckett Baseball Card Monthly* and drops BASIC and the darkroom.
    BASIC moved to Hack Reactor as "since BASIC in the early '80s".
    The baseball entry's last line is now "It's still how I work:
    understand the problem, build the tool, and measure whether it paid
    off." "Problem" replaces "system" (a card collection isn't a system),
    and "paid off" links the sale to the eval work.
    The curriculum entry is titled "Designed my own 34-week AI engineering
    curriculum", and its Read more opens with how Jared built it: himself,
    with Claude as a planning partner, drawing on DataCamp career tracks and
    videos from people working in the industry. The old title read like an
    enrolled program. The Read more names the two DataCamp career tracks
    the courses come from, but names (and links) only the primary,
    Associate AI Engineer for Developers. The secondary track is called
    "Forward Deployed Engineer", so it's described as "a second track on
    client-facing engineering", keeping the term off the site (Jared).
    Projects 3 and 6 were reworded so they don't read as the same thing:
    the bug fixer is a narrow pipeline for small issues (sandboxed fix,
    PR, resists malicious bug reports), and the capstone is an agent that
    takes any task, plans, and revises when its changes fail. Source: the
    vault's curriculum notes 03 and 06.
    No divider line above "The rest of it" (Jared); its heading and top
    margin separate it from the timeline.
    "The rest of it" uses the full content width (752px at desktop), like
    the intro, not `.prose`'s 655px measure (Jared). Its left edge already
    matches the title and intro.
    Litigation support drops "sounds like filing paperwork". WTC says
    "performance at scale". Swiftkick says "using custom skills". The DPM
    title adds WordPress. Hack Reactor's description calls it "a software
    engineering bootcamp", in lowercase, as a description, not the program's name. The curriculum's first project is "a personal
    knowledge base I can query while I work" (not "from my editor", since
    Jared queries it from T3). The chatbot "answers questions about the
    books", not only reading order, here and in the case study.
  - The ECG entry says "Marvel Epic Collection" only. The old essay also
    named DC Finest, which the case study and the live catalog don't
    cover.
- **Speaking and testimonials collections removed (Jared):** both are out
  of scope, and with no entries the dev server printed a glob-loader
  "No files found" warning for each on every reload. Removed their
  `content.config.ts` entries, their `.gitkeep` folders, and the two theme
  components that read them, `TalkCard.astro` and `Testimonials.astro`
  (nothing used them; `astro check` would fail on a deleted collection).
  Restore any of it from git history or erlandv/case. Only the
  `decisions` line remains, until the first decision record.
- **External links open in a new tab, site-wide (Jared):** a check of
  `dist/` found 34 external links in `.astro` templates that already had
  `target="_blank"`, and 2 from Markdown content that didn't (the
  epiccollection.guide and DataCamp links in the About timeline). New
  `src/plugins/rehype-external-links.mjs`, registered in
  `astro.config.mjs` under `markdown.rehypePlugins` (MDX inherits it),
  adds `target="_blank"` and `rel="noopener noreferrer"` to every
  absolute http(s) link to another host in Markdown and MDX. Internal
  links, anchors, and `mailto:` are unchanged. It was written in-house,
  with no dependencies, rather than installing `rehype-external-links`,
  because adding packages needs Jared's OK. After the change, all 36
  external links open in a new tab, so future posts are covered too.
- **404 page (Jared chose the copy):** the heading is now "Well, you found
  where it breaks." (a nod to the home headline), with "This page doesn't
  exist, or it moved. Here's where to go instead:". It stays standalone
  (the theme's design, with no nav or footer). Below "Back to Home" is a
  row of links built from `siteConfig.nav`, so a broken link to a post or
  project still gets the visitor close, and the row stays in sync with the
  nav.
- **Colors: navy dark palette (Jared).** This departs from the guide,
  which leaves colors and type until after launch. The dark palette is
  based on `#0D1526`, the background of Jared's T3 Code theme. A side-by-side
  preview against the theme default was shown before the change.
  - `src/styles/global.css` (`:root`): background `#0D1526`, secondary
    `#111B2F`, elevated `#17233B`, borders `#22304A` / `#1A2640`. Text is
    `#E6EAF2` / `#A3AEC2` / `#7A869C`, cool grays so they don't look
    off against navy.
  - Accent `#60A5FA` (hover `#93C5FD`), one shade lighter than the theme's
    `#3b82f6`. On navy, the old blue is 4.95:1 and the new one is 7.2:1.
    Contrast on the navy background: text 15:1, secondary 8.2:1, muted
    5:1 (the theme's muted gray was 4.2:1 on black). The Journey badges
    (green and amber) and the case study status green are 7–8.5:1, so
    they're unchanged.
  - The gradient tokens now start from the new accent and text colors. No
    page uses them today.
  - Also updated: the 404 page's own copy of the dark variables, and
    `theme-color` in `BaseLayout.astro`.
  - **Light mode is unchanged:** neutral white and grays, with the theme's
    `#2563eb` accent (Jared).
  - Brand images and manifest (Jared): `scripts/generate-brand-images.mjs`
    now uses the navy background, the `#60A5FA` accent for the monogram bar
    and the domain, the elevated navy for the OG card's monogram tile, and
    the secondary gray for the tagline. All seven images were regenerated.
    `site.webmanifest`'s `theme_color` and `background_color` are
    `#0D1526`.
- **Home page widths (Jared):** the intro, "Problems I Enjoy Solving",
  and the "Let's Work Together" text now share one 680px measure (about
  75 characters a line at the intro's size). The theme used 600, 680, and
  500px, so the three left-aligned blocks ended at different places. Full
  width was considered and rejected: the 1100px container would make lines
  of about 120–130 characters, too long to read comfortably.
- **No lone last word, site-wide (Jared):** at 680px, the home intro's
  first paragraph ended with "up." alone on its last line.
  `src/styles/global.css` now sets `text-wrap: pretty` on `p`, `li`, `dd`,
  `blockquote`, and `figcaption`, so the browser rebalances a block's last
  lines; the paragraph now ends on "hold up.". The standalone 404 page
  doesn't load `global.css`, so its description sets the same rule.
  Headings are unchanged. Chrome and Safari support it. Browsers without
  support wrap as before, so nothing breaks.
- **404 tab title and head tags (Jared):** the tab title is now "Page Not
  Found | Jared Aiden Wolf" (it was "404 - Page Not Found"), the same
  "Page | Name" format as every other page, built from
  `siteConfig.author.name`. The page already used the site's favicons, but
  it lacked three tags that `BaseLayout.astro` has: the Apple touch icon,
  the web manifest, and the navy `theme-color`. All three were added.
  The warning-triangle icon above the heading stays (Jared).
- **Home "Problems I Enjoy Solving" bullets (Jared):** the muted dashes
  are now accent-colored arrows (→) with a 1.5rem hanging indent, the
  same marker as the case study's lists, so a wrapped item lines up under
  its text. The list keeps its own size and line spacing.
- **Tighter list spacing, site-wide (Jared):** the theme's lists were too
  spaced out.
  - Case study lists (Key Constraints, Tech Stack, Learnings): each item's
    vertical padding went from 0.5rem to 0.125rem, so items sit about
    0.25rem apart, close to the home page's problems list.
  - Markdown lists in posts, timeline "Read more" bodies, and decision
    records: the gap between items went from 0.5rem to 0.25rem.
  - Not touched: `ArticleLayout.astro` and `CaseStudyLayout.astro`, theme
    layouts nothing uses.
- **Footnotes on one line with their numbers (Jared):** Markdown wraps
  each footnote in a `<p>` inside its `<li>`, and `global.css` sets
  `list-style-position: inside` on every list, so the block `<p>` started
  on the line below its number. `src/pages/writing/[slug].astro` now sets
  `list-style-position: outside` on `.footnotes ol`: the numbers hang in
  the list's left padding, each note starts on its number's line, and
  wrapped lines align with the text. Checked on the Sanderson draft's 9
  footnotes in the dev server, while the draft was still in the main
  checkout. Its branch, `post/sanderson-magic-api-design`, starts from
  this commit (`59ff862`), so it has the fix. A "loose" Markdown list (blank lines
  between items) also wraps its items in `<p>` and would show the same
  problem; no post has one yet.
  Footnotes are also a step smaller: 1rem, against the post body's
  1.125rem (18px to 16px).
  The gap between notes is tighter too: each note's `<p>` brought the
  post's 1.5rem paragraph margin, which is now 0, so notes sit 0.25rem
  apart, like the site's other lists.
- **Tighter Uses items (Jared):** the gap between items went from 2rem to
  1.25rem (1.5rem to 1rem on mobile), and the gap between an item's name
  and its description from 0.5rem to 0.25rem, so each name sits with its
  own description.
- **Name in the header (Jared chose option A of four mockups):** the
  site had no name in the nav, only the small line above the home
  headline. `src/components/Navigation.astro` now puts "Jared Aiden
  Wolf" (from `siteConfig.author.name`) on the left as the home link, and
  the links move to the right. The name replaces the theme's "Home" item,
  the usual convention.
  - The name is in all caps like the nav links (Jared), but larger
    (0.9375rem against 0.8125rem), bold, with wider letter spacing
    (0.08em), and in the primary text color, so it doesn't read as one
    more link.
  - The header's contents line up with the home page's 1100px container;
    the bar and its border still span the window.
  - Phones: the name and theme toggle share the first row, and the links
    scroll on a second row.
  - The header persists across View Transitions, so the nav script also
    keeps the name's `aria-current` in sync.
  - Rejected: a monogram before the name, the name with the role beside
    it, and a centered masthead above the nav.
  - **Home page:** the small "Jared Aiden Wolf · Full-Stack Developer"
    line above the headline is gone (Jared), along with its `.hero-meta`
    style. The header now says whose site it is, which replaces the
    reason given for that line earlier in this log.
- **Light mode: tinted palette and contrast fixes (Jared).** This replaces
  the earlier "light mode is unchanged" decision: Jared found the neutral
  grays too plain.
  - `src/styles/global.css` (`[data-theme="light"]`): navy text
    (`#0D1526`, the dark mode background), blue-gray secondary and muted
    text (`#46536B`, `#5F6B84`), and faint blue-gray surfaces (background
    `#F8FAFD`, cards `#EEF2F8`, elevated `#F3F6FB`, borders `#D9E1EC` /
    `#E6ECF4`). Shadows are tinted navy. The 404 page's own light
    variables match.
  - **Accent (Jared):** the theme's stock link blue (`#2563eb`) became
    `#2D5491`, a mid navy blue in the dark palette's family (hover
    `#1F3A68`). Links, list arrows, and milestone badges use it. It's
    7.2:1 on the background and stays visibly different from the navy
    text (2.4:1 between them).
  - Contrast on the light background: text 17:1, secondary 7.4:1, muted
    5.1:1 (the old muted gray was 2.5:1, below the 4.5:1 minimum), and
    accent 7.2:1.
  - **Status colors are now tokens** with a darker light-mode shade:
    `--color-learning` and `--color-transition` (Journey badges and dots),
    `--color-positive` and `--color-positive-bg` (project "ongoing"
    status, decision pros), and `--color-negative` (decision cons). Dark
    mode keeps the theme's bright values. Light mode uses `#047857`,
    `#b45309`, `#166534`, and `#b91c1c`, all 4.8:1 or better; the bright
    ones were 2.2–2.5:1 on white.
  - **`theme-color` follows the theme:** the tag still ships navy, and
    the theme scripts in `BaseLayout.astro`, `ThemeToggle.astro`, and
    `404.astro` set it to `#F8FAFD` in light mode, including across View
    Transitions and on toggle, so phone browser bars match the page. The
    manifest keeps navy.
  - Checked in the dev server in light mode: background, badge colors,
    and the `theme-color` value.
  - **Tint strengthened slightly (Jared):** background `#F8FAFD` →
    `#F4F7FC`, cards `#EEF2F8` → `#E8EEF7`, elevated `#F3F6FB` →
    `#EEF2F9`, borders `#D9E1EC` / `#E6ECF4` → `#D3DCEA` / `#E1E8F2`. The
    light `theme-color` follows the new background. Contrast on the
    background is now text 17:1, secondary 7.2:1, muted 5.0:1, and
    accent 7.0:1; every text color stays above 4.5:1 on the cards, too.
  - **Navy blue buttons (Jared):** the primary buttons were filled with
    the text color, and the navy text (`#0D1526`) still read as black at
    button size. New `--color-button` and `--color-button-text` tokens:
    light mode fills buttons with `#1F3A68` (the accent's hover shade,
    with button text at 10:1); dark mode keeps the theme's light button
    on navy. Used by the home page's `.btn-primary` and the case study's
    `.live-site-btn`.
    The outlined secondary buttons ("About Me", "View My Work") get the
    same navy blue border on hover in light mode
    (`--color-button-outline-hover`); dark mode keeps the theme's gray.
- **Underlined links in content (Jared):** the case study's text links
  (such as the epiccollection.guide link in the overview, and any links in
  the MDX body) had no underline, so they were hard to spot.
  `src/pages/projects/[slug].astro` now underlines links in its sections
  and body, in the style `.prose` links already used (1px line, 2px
  offset, thicker on hover). Post links were already underlined; they now
  use the same thickness and offset. `.prose` areas (timeline "Read more"
  bodies, About's closing section, decision records) already underlined.
  Navigation, buttons, cards, and "Read my journey"-style links are
  unchanged.
- **Kickoff post opening matches About (Jared):** the post
  (`src/content/writing/six-ai-projects-in-34-weeks.mdx`, merged in PRs
  #1 and #2, still a draft) ended its first paragraph with "Identify the
  system, build the tool, and use it to do the next thing: I've been
  making that move ever since." It now ends with the About timeline's
  line, "It's still how I work: understand the problem, build the tool,
  and measure whether it paid off." The second paragraph opened "The next
  thing is AI engineering", which leaned on the old line, so it now opens
  "Now I'm bringing that to AI engineering, and doing it in public." The
  darkroom stays in the post.
- **README rewritten (Jared):** `README.md` was the Case theme's own
  README. It now describes the site: what's on it, the stack (and why
  Astro is pinned at 5.16.7), running it locally, where things live,
  writing a post, a summary of the changes from Case, and credits. The
  theme's MIT license stays in `LICENSE`; the README says the site's
  content is © Jared Aiden Wolf, all rights reserved. The theme's `docs/`
  folder stays, for reference. "All rights reserved" for the content is
  Jared's call.
- **Theme leftovers cleaned up (Jared):** deleted `screenshots/` (the
  theme's demo images, which only the old README used). `package.json`
  now describes the site: description, keywords, author (name and URL,
  no email), repository (`jaredaidenwolf/jaredaidenwolf.com`), and
  homepage. The version went from the theme's 1.1.0 to 1.0.0 for launch,
  matched in `package-lock.json`'s two root entries. Added
  `"private": true`, so npm refuses to publish the site as a package.
- **Oxford comma audit (Jared):** a scan of all site source, the built
  HTML, the README, `.env`, and the kickoff draft found no missing serial
  commas. One list in the kickoff post was correct but read ambiguously,
  because its second item had its own "and": "the one decision that
  mattered and the alternative I didn't take". It's now "the one decision
  that mattered (and the alternative I didn't take)". Not checked: the
  theme's `docs/` (not part of the site) and the Sanderson draft (in its
  own worktree).
- **Kickoff post published, 2027-01-01 (launch day, Jared):**
  `six-ai-projects-in-34-weeks.mdx` is now `draft: false`. The build has
  10 pages (9 before); the post is at `/writing/six-ai-projects-in-34-weeks/`,
  in the sitemap, and on `/writing/`, which now says "1 article" instead of
  its empty state. The "Follow Along" button now leads somewhere.
- **Featured post on the home page (Jared):** posts have a new optional
  `featured` field (`src/content.config.ts`, default `false`), the same
  flag case studies use. The home hero's right column shows the newest
  featured post as one more card under the case studies, in the same
  style, labeled "Writing · January 2027" with the post's `description`
  as its summary. Only one post shows, so the column stays "the project
  plus the latest news"; move the flag to change which. Drafts show only
  in `npm run dev`, as on the writing pages, and the month is formatted
  in UTC like the theme's other dates. The kickoff post is featured.
- **Home case study label (Jared):** the card label reads "Case Study ·
  Role" (it was the theme's "Case · Role"); CSS uppercases it. Left as is:
  the column can reach 3 cards (2 featured case studies plus 1 post), but
  which items show is manual, via `featured`, so keeping one of each keeps
  it at 2.
- **Epic Collection Guide wording (Jared):**
  - **DC Finest, consistent everywhere:** the About timeline entry (cut in
    the About restructure) now says "Marvel's Epic Collection trade
    paperbacks, with DC Finest to follow", the kickoff post's phrase. The
    case study overview ends "DC Finest will follow." (not "comes next":
    AI features come first). Counts and the case study summary stay
    Marvel only, because they describe what's live.
  - **"First version", not "MVP":** "MVP" is startup jargon (the same
    reason "forward deployed" came off the site) and undersells 595
    volumes with covers and tracking. The timeline title is "Launched the
    first version of the Epic Collection Guide"; the launch post's
    description and TL;DR open "The first version of epiccollection.guide
    is live". The case study's summary is unchanged; its "ongoing" badge
    already says it isn't finished.
  - **Launch post** (branch `post/epic-collection-guide-launch`): the
    branch was fast-forwarded from `7ef86f6` (Step 6) to `aeba75e`, and
    `publishDate` is now 2026-12-25, the day the site launched.
    **Published 2027-01-01:** the post was finished in its own thread,
    set to `draft: false`, and merged in PR #3 (merge commit `bcccee4`),
    with two screenshots in `src/assets/writing/epic-collection-guide-is-live/`.
    The branch is deleted, locally and on GitHub. Its title is "Epic
    Collection Guide Is Live: 595 Volumes, No AI Features Yet"; the title,
    description, and TL;DR say "no AI features yet", not "no AI yet",
    because the post says Claude Code did the build, so "no AI" alone
    could read as a contradiction. It runs about 1,300 words with
    captions, over the planning doc's 800–1,200 for Epic Collection posts.
    Jared's style rules for posts: Oxford commas, and no semicolons.
- **About, "The rest of it" (Jared):** "European dragons specifically"
  is now "Western dragons specifically".
- **About, "The rest of it" (Jared):** the Doctor Who sentence is gone.
  In its place, just before the dragons sentence: "Every new hobby starts
  as "I'll just try it" and ends with a shelf, a spreadsheet, and
  opinions." It sums up the hobbies before it, and "opinions" leads into
  the dragons line's "hill I will die on".
  Then (Jared): "a shelf (or four)", and the paragraph opens "I live in
  Western Massachusetts with my wife and three cats." ("beautiful" was
  considered and dropped as generic next to the specific details.)
- **ECG launch post retitled (Jared):** "Epic Collection Guide Is Live:
  595 Volumes, No AI Features Yet" (it was "From a Comic Spreadsheet to a
  Catalog Site"). The kickoff post's link to it now uses the new title;
  that was the only other place the old one appeared. The slug is
  unchanged.
- **Case study links to the code (Jared):** Jared made
  `jaredaidenwolf/epic-collection-guide` public. Projects have a new
  optional `repo` field (`src/content.config.ts`), shown as an outlined
  "View the code ↗" button beside "Visit the live site ↗", in the home
  page's secondary-button style, so the live site stays the main action.
  The case study's body now ends with the launch post's closing line,
  linking the repo and its `CLAUDE.md`: "The code is on GitHub, including
  the `CLAUDE.md` that logs every difference from the setup guide." Both
  links return 200. The rest of the case study was checked against the
  launch post, and nothing else needed to change.
- **About timeline, Epic Collection Guide entry (Jared):** "It launched
  with no AI; each AI feature goes in…" is now "It launched with no AI
  features, and each one goes in…", matching the launch post's "no AI
  features" (Claude Code did the build) and dropping the semicolon. The
  chatbot is named "Ask the Guide", as in the case study and the post.
  The "Read more" links add the launch post between the case study and
  the site.
- **"Over 20 years", not "25 years" (Jared):** the timeline puts
  litigation support from October 1995 to January 2018, about 22 years,
  so "25 years" overstated it. Changed in all five places: the home page
  intro, the About description (`pages.config.ts`), the kickoff post, the
  launch post ("Over 20 years in litigation support taught me this."),
  and the README. `SITE_AUTHOR_BIO` in `.env` gives no number. This
  closes the open "25 years" question.
- **README before launch (Jared):** "Writing a post" explains
  `featured: true`, the changes list adds the featured post card and the
  case study's live-site and code buttons (`url` and `repo`), and the
  credits' semicolon became two sentences. A deploy note waits for
  Step 9, when `wrangler.jsonc` exists. Jared made the repo public on
  2027-01-01.
- **Case study review pass (Jared):** checked against the published
  launch post; no factual errors or contradictions. Changes:
  - "Phase 0" and "Phase 1" (internal terms) became "the first version"
    and "the semantic search that comes next"; "no AI" became "no AI
    features", as in the post.
  - "Build guide" became "setup guide" throughout, and "already wrong in
    several places" became "already out of date", both matching the post.
  - Problem: "Collectors track these volumes in spreadsheets, if at all,
    and the only public guide I could find…" (it said "the only
    comparable guide is…", stated as fact).
  - Constraints: "working evenings and weekends". The cover constraint's
    semicolon became ", so".
  - Impact: "that log will decide whether automating the upkeep is worth
    building" (the old "it decides" was ambiguous).
  - The front matter comment no longer says to update after the launch
    post.
  - Key decisions: the stack decision's reasoning said "so user
    accounts can wait for a later phase", which was about data storage,
    not page rendering. It's now its own decision, second of five: keep
    personal tracking in localStorage, not user accounts. Its reasoning
    uses the launch post's "no accounts to build or secure yet" and names
    the trade-off (tracking stays in one browser and doesn't sync; the
    ECG code has no export or import). The alternative is user accounts
    with tracking in PostgreSQL. The stack decision's reasoning is now
    just "No Node toolchain and one service to deploy."
- **`npm audit`: launch as is (Jared, 2027-01-01).** Closes the Step 1
  note. Still 34 advisories (2 critical, 26 high, 4 moderate, 2 low),
  nearly all in build and dev tooling (Vite, Rollup, the language
  server, parsers). The output is static, so none of it runs for
  visitors; the critical Astro advisory is in `@astrojs/node`'s image
  endpoint, which this site doesn't use. A dry run of `npm audit fix`
  (no `--force`) changes 131 packages, including astro 5.16.7 → 5.18.2
  and a language server that adds `@astrojs/astro2tsx`, the area that
  broke `astro check` on Astro 7. **Next week:** test it on a throwaway
  copy (`npm run build`, then compare `dist/`); adopt it if clean, and
  update the 5.16.7 lock note. Five advisories need major upgrades
  (astro 7, sharp 0.35, `@astrojs/mdx` 8, zod) and stay either way.
- **Analytics: Cloudflare Web Analytics, set up in Step 9 (Jared,
  2027-01-01).** Chosen over Google Analytics: no cookies or personal
  data (so no consent banner for EU and UK visitors), not blocked as
  often by the developer audience, no heavy third-party script, and no
  new service. It covers page views, top pages, referrers, countries,
  and page speed; it has no events or funnels. Neither the guide nor the
  planning doc mentions analytics. **Don't count local or preview
  visits (Jared):** if Cloudflare injects the script at its edge, local
  servers never get it. If it needs a script tag, load it only in
  production builds (`import.meta.env.PROD`, which skips `npm run dev`)
  and only when `location.hostname` is `jaredaidenwolf.com` (which skips
  `npm run preview` and `*.workers.dev`). Check the current Cloudflare
  docs for which method applies to Workers static assets.

### Step 9: Deploy to Cloudflare Workers — 2027-01-01 (launch day)

Done. `wrangler.jsonc` and the Wrangler pin went in `0a3ebae`. The repo is
connected through Workers Builds, and the site is live on `workers.dev`.
The custom domain and analytics wait for Step 10.

- **Docs checked 2027-01-01:** Cloudflare's Astro on Workers guide, static
  site generation, Builds configuration, and the build image. They agree
  with the guide on every point that matters: no `main` for a static site,
  `not_found_handling: "404-page"` for a custom 404, default commands
  `npx wrangler deploy` and `npx wrangler preview`, build variables under
  Settings → Build, and auto-configuration (which adds the adapter) only
  when the repo has no Wrangler config. The build image still defaults to
  Node 24.22.1 and reads `.node-version`.
  - The Astro guide's build command is `npx astro build`. The project keeps
    `npm run build`, so `astro check` can stop a broken deploy.
  - `html_handling` defaults to `auto-trailing-slash`. Astro builds each page
    as `about/index.html`, so pages serve at `/about/`, matching the
    canonical URLs and the sitemap. No setting needed.
  - The Builds docs now say outright that runtime variables never reach the
    build, and that Builds tracks the Worker by tag, not name.
- **`wrangler.jsonc`:** the guide's file, with `compatibility_date`
  `2027-01-01` (the docs say to use the day the file is created) and
  comments. **Worker name `jaredaidenwolf-com` (Jared):** names can't contain
  dots.
- **Wrangler pinned (Jared):** `npm install --save-dev wrangler` installed
  4.177.0 (the guide tested 4.173.1). Workers Builds uses the version in
  `package.json`, so a new Wrangler release can't change a deploy without a
  commit.
  - Astro (5.16.7), sharp (0.34.5), and TypeScript are unchanged. npm moved
    three shared dependencies up a minor version so Wrangler's own sharp
    (0.35.5, under miniflare) could share them: `semver` 7.7.3 → 7.8.6,
    `@img/colour` 1.0.0 → 1.1.0, and `@emnapi/runtime` 1.7.1 → 1.11.3. The
    build still gives 0 errors, 0 warnings, and 0 hints.
  - **New with npm 11:** the install warns that 5 packages' install scripts
    (esbuild, fsevents, sharp, workerd) aren't "covered by allowScripts".
    The build and the dry run work as they are. Nothing was approved.
    Revisit if `wrangler dev` is ever needed, since it runs `workerd`.
- **Dry run:** `npx wrangler deploy --dry-run` read 40 files from `dist`,
  said "No bindings found", and made no mention of adapters or generated
  config. The guide saw 87 files from the untouched theme. The difference
  is the deleted sample content.
  - **New since the guide:** Wrangler 4.177.0 prints a banner recommending
    `cf`, "Cloudflare's recommended default CLI". It isn't needed here:
    Workers Builds still runs `npx wrangler deploy`. Not installed. Wrangler
    also says it collects anonymous telemetry.
- **`.gitignore`:** added `.wrangler/`, Wrangler's local state folder, as
  Cloudflare's templates do. The dry run didn't create it, but `wrangler
  dev` and some other commands do.
- **README:** new "Deploying" section covering `wrangler.jsonc`, the build
  and deploy commands, preview branches, build variables, and the dry run.
- **Analytics plan (done in Step 10, and it worked):** use Web Analytics' automatic setup,
  which Cloudflare's docs say is on by default for a proxied zone and
  "will inject the JS snippet on all pages (sub-domains) under the zone".
  It only runs at Cloudflare's edge for the zone, so `npm run dev`,
  `npm run preview`, and `*.workers.dev` never get the beacon, with no code
  change. The docs don't say outright that Worker responses on a custom
  domain get it, so check the live HTML after Step 10 (it should load
  `/cdn-cgi/rum` or `cloudflareinsights.com`). Fallback: the manual snippet
  in `BaseLayout.astro`, gated on `import.meta.env.PROD` and
  `location.hostname === 'jaredaidenwolf.com'`, with automatic setup turned
  off, because the docs say not to run both.
- **Dashboard flow, 2027-01-01 (differs from the guide's steps):**
  - Workers & Pages → Create application now opens "Make something new",
    with **Connect GitHub** as its own button. Pages is behind "Need to use
    the legacy Pages workflow?".
  - GitHub asked Jared to authorize the "Cloudflare Workers and Pages" app.
    Jared did that step himself.
  - The setup form filled in the project name `jaredaidenwolf-com` and all
    three commands from the repo. It has no production-branch field (it
    defaulted to `main`). It has room for only one variable, without saying
    whether it's a build or a runtime variable, so it was left empty. The
    first build ran with no variables, on `workers.dev` only.
  - Deploying made Cloudflare create an API token, "jaredaidenwolf-com build
    token" (Jared approved). Two "Manually deployed" versions from the
    dashboard appear before the first Git build. The setup flow made them.
  - **Runtime variables can't be added at all:** Settings says "Variables
    cannot be added to a Worker that only has static assets". So the
    guide's build-versus-runtime trap can't happen on this Worker.
  - **Build variables:** the ten `.env` values (everything but the empty
    socials and the unused `SITE_AUTHOR_LOCATION`) were added under
    Settings → Builds → **Production** → Variables and secrets, without the
    `.env` quotes. The **Previews Base** tab has its own set. Its
    **Import** button copied all ten from Production, so preview builds
    don't show the theme's placeholders. Cloudflare now calls the section
    "Builds", not "Build".
- **Build image picked `.tool-versions`:** the build log says "Found a
  .tool-versions file in repository root" and installed Node **24.24.0**,
  the same version as local, not the image's default 24.22.1. The docs only
  mention `.node-version` and `.nvmrc`. Keep both files in sync. The build
  ran npm 10.9.2 (local is 11.21.3). The lockfile installed cleanly with
  `npm clean-install`.
- **Live check:** the Worker is at
  `https://jaredaidenwolf-com.jaredaidenwolf-com.workers.dev` (the account's
  subdomain is also `jaredaidenwolf-com`). After the rebuild, every page,
  the sitemaps, and `robots.txt` are byte-identical to a local
  `npm run build`, so the variables arrived whole and without quotes. An
  unknown path returns 404 with `dist/404.html`. `/about` redirects (307)
  to `/about/`, and `/404.html` redirects to `/404`, both from the default
  `auto-trailing-slash`.
- **Domain:** registered at Namecheap, so Step 10 takes the guide's
  "Registered elsewhere" path: add the zone to Cloudflare, then switch
  Namecheap's nameservers. Email runs through Gmail, so the
  imported DNS records must keep the MX, SPF, DKIM, and DMARC records, or
  mail stops when the nameservers change.

### Step 10: Connect the domain — 2027-01-01 (launch day)

Done. The domain is registered at Namecheap, so this followed the guide's
"Registered elsewhere" path. **The site went live at
https://jaredaidenwolf.com on 2027-01-01**, a few minutes after the
nameserver switch, not the guide's "minutes, up to 48 hours" worst case.

- **DNS before the move** (read from Namecheap's Advanced DNS and public
  DNS, 2027-01-01):
  - `A @` and `A www` pointed to `66.175.212.27`, which now redirects to
    an unrelated third-party site. It was probably an old host whose IP got
    reassigned, so the domain had been sending visitors to a stranger's
    page.
  - `CNAME dpm → hosting.gitbook.com`. Dropped (Jared): no longer used.
  - Five Google MX records from Namecheap's "Gmail" mail setting, which
    doesn't list them as host records: `aspmx.l.google.com` (1),
    `alt1`/`alt2.aspmx.l.google.com` (5), and `aspmx2`/`aspmx3.googlemail.com`
    (10).
  - **No TXT records at all:** no SPF, DKIM, or DMARC, and no Google
    verification record. There was nothing to carry over, but it's a
    deliverability gap (see "Still to do").
  - No DS record at `.com`, so DNSSEC was off, and nothing needed turning
    off before the switch.
  - DNS lookups from the terminal (`dig`, DNS over HTTPS with `curl`) are
    blocked by the sandbox here. The checks went through `dns.google`'s
    JSON API in a browser tab.
- **Cloudflare zone (the guide's "Add a site" is now Domains → Add domain →
  "Connect an existing domain"):**
  - Free plan. The setup page's bot defaults were kept: search engines, AI
    training crawlers, and agents are all "Allow". "Bot Preference Sync"
    (adds Cloudflare's bot settings to the top of the served `robots.txt`)
    and "Share site and page insights" were left on. Nothing is blocked.
  - The automatic import found the two `A` records and all five MX records,
    with matching priorities. It missed the `dpm` CNAME, which Jared then
    dropped anyway. Both stale `A` records were deleted before activation.
  - Assigned nameservers: `jay.ns.cloudflare.com` and
    `riya.ns.cloudflare.com`.
- **Worker custom domain:** `jaredaidenwolf.com` added under the Worker's
  Domains tab while the zone was still pending, so it serves as soon as the
  zone goes active. Cloudflare created a proxied "Worker" DNS record for it.
- **`www` redirects to the root domain, rather than being a second custom
  domain:** one address per page, matching the canonical URLs and the
  sitemap.
  - DNS: `AAAA www 100::`, proxied. That's Cloudflare's documented
    placeholder for a hostname that only redirects.
  - Redirect Rule "Redirect www to root", from the "Redirect from WWW to
    root" template: `https://www.jaredaidenwolf.com/*` →
    `https://jaredaidenwolf.com/${1}`, 301, query string preserved. The
    rule builder rejects a `*://` pattern, because it wants a protocol.
  - **Always Use HTTPS turned on.** It was off on the new zone, and it
    covers `http://` for both hostnames, including `http://www`. The Worker
    doesn't redirect to HTTPS itself, so there's no loop.
- **Nameservers switched at Namecheap:** Domain → Nameservers → Custom DNS,
  with the two Cloudflare nameservers. Namecheap replied "Nameservers
  UPDATED". From now on, Namecheap's "Gmail" mail setting no longer
  applies. The MX records live in Cloudflare.
- **Activation:** the `.com` registry listed the Cloudflare nameservers
  within minutes, and Cloudflare marked the zone active about 5 minutes
  after the switch. Gmail's MX records resolved through Cloudflare from
  the start, so mail had no gap.
- **Live check:** all 13 pages, both sitemaps, and `robots.txt` on
  `https://jaredaidenwolf.com` are byte-identical to a local build. An
  unknown path returns 404. `http://` → `https://` is a 301. `www` → root
  is a 301 that keeps the path and query string (`http://www` takes two
  hops). Responses come from `server: cloudflare` with `cache-control:
  public, max-age=0, must-revalidate`, which doesn't block beacon
  injection (only `no-transform` does).
- **Web Analytics: automatic setup works on a Worker custom domain.** This
  closes the Step 9 question. Observability → Web analytics → Add a site →
  the zone's hostname showed "Deploy with automatic setup". No code
  change: `BaseLayout.astro` has no snippet, and none is needed.
  - Cloudflare adds the beacon (`static.cloudflareinsights.com/beacon.min.js`,
    with an SRI hash and `"spa":2`, so the theme's View Transitions count
    as page views) at its edge, only on the zone's hostname, and only for
    browser-like requests. A plain `curl` gets the untouched HTML.
  - Not injected on `*.workers.dev`, and it can't reach `npm run dev` or
    `npm run preview`, so local and preview visits aren't counted, as
    Jared wanted.
  - The dashboard showed 12 page views and 3 visits within a minute of
    setup, from Jared's own browser.
- **Jared's own visits aren't counted (Jared):** a Configuration Rule,
  "Skip Web Analytics for my home network" (Rules → Configuration Rules),
  matches `ip.src` against the home IPv4 address and the home IPv6 `/64`,
  and sets **Disable Real User Monitoring (RUM)**. Cloudflare then leaves
  the beacon out of those responses. Its docs say Configuration Rules
  override Web Analytics rules.
  - The addresses live only in the rule, not in this public repo. They came
    from Cloudflare's `/cdn-cgi/trace` in Jared's browser.
  - IPv6 uses the `/64` prefix, because macOS rotates its temporary IPv6
    address about daily, while the ISP-assigned prefix stays fixed. Browsers
    reach the site over IPv6 from home, so that's the entry that usually
    matters.
  - **Update the rule** if the ISP changes either address. Check
    `https://jaredaidenwolf.com/cdn-cgi/trace` and compare. It doesn't
    cover the phone on cellular or other networks.
  - Checked from the home network: the page HTML has no beacon. It can't be
    checked from another network here, because this machine's sandbox goes
    out through the same home IPv6.
  - Visits counted before the rule (Jared's testing on launch day) stay in
    the totals.
- **Email authentication (Jared, 2027-01-01):** the domain had no SPF,
  DKIM, or DMARC. Google Workspace is the only sender. All three records
  are in Cloudflare DNS and confirmed in public DNS.
  - **SPF:** TXT on `@`, `v=spf1 include:_spf.google.com ~all`. `~all`
    (soft fail) is Google's recommendation. Cloudflare's DMARC page flags it
    as a warning and would prefer `-all`. Revisit once DMARC is enforcing.
  - **DKIM:** a 2048-bit key generated in Google Admin (Apps → Google
    Workspace → Gmail → Authenticate email), selector `google`, published
    as TXT `google._domainkey`. After public DNS served it unchanged,
    **Start authentication** was clicked, and the status reads
    "Authenticating email with DKIM". Google Admin required Jared's passkey,
    which he entered himself.
  - **DMARC:** Cloudflare's Email → DMARC Management wrote
    `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:…@dmarc-reports.cloudflare.net`,
    which is monitoring only, with aggregate reports going to Cloudflare's
    dashboard instead of a mailbox. The first report usually takes about
    24 hours.
  - **Test passed:** a message from `jared@jaredaidenwolf.com` to an
    outside Workspace account showed SPF, DKIM (domain
    `jaredaidenwolf.com`), and DMARC all PASS in "Show original".
  - **Next (in 2–4 weeks):** if the reports show only Google and everything
    passing, move DMARC to `p=quarantine`, then later `p=reject`.
  - Gotcha: a password manager's icon in Cloudflare's DNS Name field broke
    simulated typing. Setting the field values directly worked.
- **Still to do (not part of the guide):**
  - **`workers.dev` still serves the site.** It carries the same canonical
    tags, which point at `jaredaidenwolf.com`, so search engines should
    prefer the real domain. Turning it off (Worker → Domains) would also
    turn off the preview URLs, which live on `workers.dev`. Left on.

### Step 11: RSS feed — 2027-01-01 (launch day)

Done. Committed in `35e7549` and live at https://jaredaidenwolf.com/rss.xml
about 90 seconds after the push.

- **Docs and npm checked 2027-01-01:** `@astrojs/rss` 4.0.20 is still the
  latest (published 2026-12-01), the version the guide tested with Astro
  5.16.7. It declares no Astro peer dependency. Astro's RSS recipe matches
  the guide's code, except that its discovery tag uses an absolute `href`
  (`new URL('rss.xml', Astro.site)`).
- **Install (Jared approved):** `npm install --save-exact @astrojs/rss@4.0.20`,
  pinned exactly like Wrangler. It added 10 packages and changed no existing
  versions. It brings its own zod 4.6.7, nested under it, so Astro's zod
  3.25.76 is untouched. npm 11 repeated the Step 9 "allowScripts" warning.
  Nothing was approved.
- **`src/pages/rss.xml.js`:** the guide's code, with these changes:
  - **Drafts:** it keeps only `data.draft === false`, with no
    `import.meta.env.DEV` exception, so drafts stay out of the feed even in
    `npm run dev`. Checked with a temporary draft on a separate dev server
    (port 4399): `/writing/` listed it, and the feed didn't. The draft was
    deleted and the server stopped afterwards.
  - **Title:** `siteConfig.author.name` ("Jared Aiden Wolf"), not the
    guide's hard-coded "Jared Wolf" (Step 2's name decision).
  - **Description:** the Writing page's description from `pages.config.ts`.
    The guide's "Write-ups from six AI engineering projects…" is the old
    Writing copy, replaced in the pre-launch content pass.
  - **Additions:** post `tags` become `<category>` elements, and the channel
    gets `<language>` from `SITE_LANGUAGE`.
- **Dates:** `publishDate` is UTC midnight, and `@astrojs/rss` writes it
  with `toUTCString()`, so the feed shows the intended day whatever the
  build machine's time zone: `Fri, 25 Dec 2026 00:00:00 GMT` and
  `Fri, 01 Jan 2027 00:00:00 GMT` in a local (New York) build.
- **Autodiscovery (`BaseLayout.astro`):** the guide's tag, with the title
  "Jared Aiden Wolf" from `siteConfig.author.name` and the docs' absolute
  `href` (`https://jaredaidenwolf.com/rss.xml`), like the canonical tags.
  Its comment is `{/* */}`, so it doesn't ship. The standalone 404 page
  doesn't use `BaseLayout`, so it has no tag, which is fine.
- **Footer RSS link (Jared, not in the guide):** a feed icon alone, with no
  "RSS" text (Jared), after LinkedIn, in the same muted style and hover as
  the social links. The icon is an inline SVG (13px, `currentColor`,
  `aria-hidden`), and the link carries `aria-label` and `title` "RSS feed",
  so screen readers announce it and a hover shows what it is. It opens in the same tab, because it's an
  internal link. The separators are now rendered after each social link, so
  RSS always follows a dot, and the footer no longer hides the row when no
  socials are set.
- **README:** the feed is mentioned under Writing, Stack, "Where things
  live", "Writing a post", and the changes list. The README's one
  semicolon ("Speaking and testimonials removed; …") became a comma and
  "and".
- **Check:** `npm run build` gave 0 errors, 0 warnings, and 0 hints, with
  `dist/rss.xml` added. `xmllint` parses it. It has 2 items, newest first,
  and both links have matching pages in `dist/`. The feed isn't in the
  sitemap, which is expected (the sitemap lists pages only). The dev server
  serves it as `application/xml`.
- **Live check, 2027-01-01:**
  - `https://jaredaidenwolf.com/rss.xml` returns 200 with `content-type:
    application/xml` (what `@astrojs/rss` sets, and what Workers static
    assets serve for `.xml`) and the same `cache-control` as the pages.
  - The feed is byte-identical to the local build, both for a plain `curl`
    and for a Safari User-Agent with a browser `Accept` header. **No Web
    Analytics beacon:** Cloudflare injects it into HTML only, as expected.
  - All three links in it (the channel and both posts) return 200.
    `http://` and `www` both 301 to `https://jaredaidenwolf.com/rss.xml`.
  - The live home page has the discovery tag and the footer icon.
  - **Validation:** the W3C Feed Validator is offline. W3C suspended all
    its validators after a security incident on 19 and 20 December 2026,
    and expects to reopen them in early January. Instead, `xmllint` parses
    the live feed, and a script checked it against the RSS 2.0 rules: the
    channel has `title`, `link`, and `description`, items use only RSS 2.0
    elements, `pubDate` parses as RFC 822 in GMT, and each `guid` is a
    permalink equal to its `link`. **Re-run the W3C validator once it's
    back** (validator.w3.org/feed).
