## Project rules

Read `CLAUDE.md` in this folder first. It holds this project's ground rules,
stack decisions, and its log of deviations from the setup guide.

## Development

Start the dev server with:

```
npm run dev
```

It serves http://localhost:4321 with hot reload. This project is locked to
Astro 5.16.7, which has no `astro dev --background`, `stop`, `status`, or
`logs` (those came in later Astro versions). Run `npm run dev` as an
ordinary background process if you need one, and stop it when you're done.

Run `npm run build` (`astro check && astro build`) to catch schema and type
errors that the dev server skips.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
