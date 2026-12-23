# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

npm workspaces monorepo (Node ≥ 24, `.node-version` pins 26) for the `structured-data-generators` npm package:

- **packages/structured-data-generators/** is the published package: zero-dependency, ESM-only TypeScript. schema.org interfaces with literal-typed `@type`, `create*Schema` factories, and the `toJsonLd` serializer (escapes `<`, `>`, `&`, U+2028, U+2029 for safe `<script>` embedding).
- **apps/docs/** is the SvelteKit 3 documentation site (adapter-static, fully prerendered, deployed as an assets-only Cloudflare Worker on the custom domain structured-data-generators.com). Depends on the package with a plain `"*"` range (npm has no `workspace:` protocol) and dogfoods it for its own JSON-LD. All Kit and mdsvex config lives in `apps/docs/vite.config.ts`, because Kit 3 refuses to start if a `svelte.config.js` exists. `$lib` is gone; import through the `#lib/*` subpath import in `apps/docs/package.json`, with explicit extensions (`#lib/config.ts`).

## Commands

```sh
npm ci               # install all workspace deps
npm test             # build the package, then node --test (tests import the BUILT package by name)
npm run check:ci     # tsc --noEmit (package, includes tests/types.test-d.ts) + svelte-check (docs)
npm run build        # package (tsc -p tsconfig.build.json → dist/), then docs
npm run lint         # oxlint from the root (configs live at the root)
npm run format       # oxfmt from the root
npm run dev          # build package once, generate the API pages, then docs dev server (docs resolve the package via dist/)
npm run deploy:docs  # manual wrangler deploy; Cloudflare already deploys every push to main
```

## Architecture constraints

- **Emitted JSON bytes are the contract.** Factories stamp `@type` first and spread options verbatim. They inject no defaults, and JSON key order follows the caller's option order. Consumers byte-snapshot this output. Exact-string tests in `tests/schemas.test.ts` pin it; changing emitted bytes (key order, escaping, `@context`, adding defaults) is never a patch release.
- **One file per schema.org node type**, in `packages/structured-data-generators/src/schemas/`: its interface, its options and its `create*` factory, with their JSDoc. `EducationalOrganization`, `CollegeOrUniversity` and `HighSchool` share a file, and so do `CollectionPage` and its reference shape. `schemas/index.ts` re-exports every file, `schemas/structured-data-schema.ts` holds the `StructuredDataSchema` union and the `Any…Schema` unions inside it, and helpers that several files use live in `src/internal.ts`, which is never re-exported. Import another file's types with `import type`: types may refer to each other in a cycle, but runtime imports must not. A new node type needs its file, a line in `schemas/index.ts`, a place in the unions (see below), its name in the package README's list and an exact-string test, but no edits to the JSDoc of the types it uses or is used by; only a new `@category` also needs a `CATEGORIES` entry in `generate-api.ts` and an overview page.
- **schema.org's vocabulary decides what a field takes.** Four rules keep that the same on every type. Widening a field breaks code that reads it, so apply them when the field is added:
  - **Subtypes.** A parent type that fields take and that has modelled subtypes has a union named after it in `structured-data-schema.ts`: `AnyOrganizationSchema`, `AnyPlaceSchema`, `AnyOfferSchema`, `AnyRatingSchema`, `AnyContactPointSchema`, and `AnyCreativeWorkSchema` for schema.org's `CreativeWork`. Fields take the union, never the parent alone. A new type joins the union of every parent it has in schema.org, or `StructuredDataSchema` when it has none. The first modelled subtype of such a type needs a new union, with a doc comment and a row in `Unions` in `types.test-d.ts`.
  - **References.** A field that takes a node also takes `NodeRefSchema`. The exception is `itemListElement`, which the list factories build themselves. `NodeRefSchema` forbids every other field a node has, except `@type`. It reads them off `StructuredDataSchema`, so a new type needs no edit there.
  - **Arrays.** A field takes an array when several values make sense, next to a single value, and then on every type that has it. The exception is `worksFor` on an `EmployeeRole`, because a role has one employer. `mainEntity` takes one value on every type: schema.org [reserves it for the primary entity](https://schema.org/docs/datamodel.html#mainEntityBackground), and `about` takes several.
  - **One declaration.** A property that several types have is declared on one of them, and the others write `ArticleSchema["author"]`, unless it holds only text or numbers. Some properties follow another one with the same range: `publisher` and `seller` follow `author`, `alumniOf` and `recognizedBy` follow `manufacturer`, `mainEntityOfPage` and `license` follow `isPartOf`, and `mentions` follows `about`. Every creative work has `isPartOf`, `about` and `mentions`.
- **A type whose schema.org parent is also modelled extends it**: `interface ProfilePageSchema extends Omit<WebPageSchema, "@type" | "@id">`, so fields added to the parent reach it. A type with two modelled parents, such as `LocalBusinessSchema`, extends both. The exceptions are `CountrySchema` and `BreadcrumbListSchema`, whose factories take positional arguments. Redeclare a field only to require it, change its type or narrow its doc. Type a redeclared field that holds nodes as `Parent["field"]` so it widens with the parent, or write its type out if the parent's is optional and this one is required. The generated page lists the type's own fields first, then the inherited ones.
- Package tests import `"structured-data-generators"` by name. Node self-reference resolves it through the `exports` map to `dist/`, so every test run validates the exports map and the shipped artifact. That's why `npm test` builds first.
- `tests/types.test-d.ts` holds compile-time assertions, including the subtype, reference and array rules above for every factory; it is checked by `tsc --noEmit` and deliberately not matched by the `node --test` glob.
- The source is fully erasable TypeScript syntax so `node --test` can run `.ts` test files natively.
- **The API reference is generated from the package's JSDoc.** `apps/docs/scripts/generate-api.ts` runs TypeDoc on `src/index.ts` and writes one page's data per factory to `apps/docs/src/lib/generated/` (gitignored), served by the `docs/api/[category]/[slug]` route. The docs `dev`, `build` and `check` scripts run it first. Every `create*` export needs a summary whose first paragraph becomes the page's lead and meta description and starts with a word such as "Builds" (the category list lowercases it after the name), `@category` matching a title in the script's `CATEGORIES`, and a fenced ` ```ts ` `@example` whose last top-level `const` is the shown output. It also needs a doc comment on every field of its options interface, or `@param` for positional arguments. `@remarks` becomes Notes and `@see` becomes Related. Fields show their type as the source declares it: aliases by name, union members in declared order. An alias made only of string literals, such as `ItemAvailability`, needs a doc comment, and its values are listed below the table. A union of nodes links to a list of its members, also below the table. "Used by" lists the fields that take the type the factory returns, or a union it is in, so don't write `@see` links such as "`createProductSchema`, which takes a brand as `brand`"; use `@see` for what that list can't say. The script type-checks and runs every example against `dist/`, and fails the docs build on a gap or a broken `{@link}`. The category overview pages and `toJsonLd`'s page stay hand-written.
- The package was extracted from viktorvav99/portfolio's `$lib/seo`; the portfolio consumes it and keeps its own site-specific wrapper (`ROBOTS`, site refs, `SEO.svelte`).

## Releasing

1. On a branch from the latest `main`, run `npm version <minor|patch> -w structured-data-generators --no-git-tag-version`, which updates `package.json` and `package-lock.json`. Commit as `release: vX.Y.Z` and open a pull request.
2. Merge it once its checks pass. `main` requires the "Build" check. Admins can bypass it, but don't for a release.
3. After CI has also passed on the release commit on `main`, run `git fetch origin && git tag vX.Y.Z <sha> && git push origin vX.Y.Z`. Push the tag by name: `--follow-tags` skips lightweight tags. Only admins can create, move or delete `v*` tags.
4. `release.yaml` publishes to npm and creates the GitHub Release, which is the changelog (there's no CHANGELOG file). npm can take a few minutes after the workflow finishes to show the version as `latest`. That isn't a failed publish.
5. The generated notes only list pull requests. Write the output changes and TypeScript changes above them, as in [v0.3.0](https://github.com/VIKTORVAV99/structured-data-generators/releases/tag/v0.3.0): save the body with `gh release view vX.Y.Z --json body -q .body > notes.md`, edit it, then run `gh release edit vX.Y.Z --notes-file notes.md`.

Publishing uses **npm OIDC trusted publishing**. There is no NPM_TOKEN secret, and none must ever be created. The npmjs.com trusted-publisher config binds this repo + the workflow filename `release.yaml`; renaming that file silently breaks publishing until the npm-side config is updated. The first-ever publish (v0.1.0) was manual from a laptop because OIDC cannot create a new package; every publish after goes through the tag flow. `--provenance` stays explicit in the workflow. Versioning: during 0.x, new schemas = minor, fixes = patch, any emitted-JSON byte change = minor with a loud release note.

## Tooling

- **oxlint + oxfmt** configs at the repo root cover all workspaces; run them from the root. oxlint prints nothing when clean.
- **Test runner:** `node --test` with `node:assert/strict` (not bun:test, not vitest).
- **publint + @arethetypeswrong/cli** validate the packed tarball in CI and in `prepublishOnly`; attw needs `--profile esm-only` or it fails ESM-only packages on node10 noise.
- **The docs workspace is on TypeScript 6 (`~6.0.3`), the package on TypeScript 7.** SvelteKit 3 needs TS `^6 || ^7.1`; on 7.0 it warns and skips route type generation. svelte-check accepts only `^5 || ^6`. npm nests Kit, svelte-check and TS 6 under `apps/docs/node_modules`; check with `npm ls typescript`. Dependabot ignores TS ≥ 7 for `/apps/*`. Move docs to TS 7 once 7.1 is stable and a svelte-check release accepts `^7.1`.
- **Run the scripts with npm, not bun.** `bun run` rewrites the nested `npm run build -w <workspace>` calls into `bun run build -w …`, ignores `-w`, and re-runs the root `build` forever. A docs-only build fails too, because the docs need the package's `dist/`. So the docs Worker's Workers Builds config uses the repo root as its root directory, with build command `npm run build` and deploy command `npx wrangler deploy --config apps/docs/wrangler.jsonc`; a preview command needs the same `--config`.
- **mdsvex 1 Markdown is not CommonMark.** In mdsvex, `*x*` is bold, `_x_` is italic and `**x**` is nested bold. oxfmt formats `.md` as CommonMark and rewrites `*x*` to `_x_`, silently turning bold into italics. Write bold as `<strong>…</strong>` in docs pages; both tools leave it alone.
