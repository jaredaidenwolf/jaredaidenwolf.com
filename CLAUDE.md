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
  About page, nav or page intros.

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
- **Don't commit, push or open PRs** unless asked. Don't install tools, or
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

`create-astro` added `AGENTS.md`, the cross-tool file that Codex, Cursor and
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
  the language server). The fixes for the `astro`, `@astrojs/mdx` and `sharp`
  advisories need major upgrades, which conflict with the 5.16.7 lock. Nothing
  has been changed yet. Decide before launch whether to run a non-breaking
  `npm audit fix` or `npm update` (within 5.x), followed by a rebuild.
- **Astro 7 re-test, 2026-12-25:** repeated the guide's test on a throwaway
  copy, not in the project, with astro 7.5.3, `@astrojs/mdx` 8.2.1,
  `@astrojs/sitemap` 3.7.8, `@astrojs/check` 0.9.12 and TypeScript 5.9.3.
  The result is the same as on 2026-12-13: `astro build` works (34 pages),
  but `astro check` crashes with `convertToTsx is not a function`, so
  `npm run build` would fail. The 5.16.7 decision stands.
