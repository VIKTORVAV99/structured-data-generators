---
title: Getting started
description: Install the package, build your first schema, and put it in your page's head.
---

## Install

```bash
npm install structured-data-generators
```

ESM-only, zero dependencies, plain TypeScript. It runs anywhere JavaScript does (Node, Bun, workers, browsers, any bundler).

## Build a schema

Every factory takes the schema's properties and stamps the right `@type` for you. The return type keeps `@type` as a literal, so anything you compose stays checked end to end.

```ts
import { createPersonSchema } from "structured-data-generators";

const person = createPersonSchema({
  "@id": "https://example.com/#person",
  name: "Ada Lovelace",
  url: "https://example.com",
  jobTitle: "Mathematician",
  sameAs: ["https://en.wikipedia.org/wiki/Ada_Lovelace"],
});

person["@type"]; // typed as the literal "Person"
```

## Serialize it

[`toJsonLd`](/docs/api/serialize) wraps the schema with `"@context": "https://schema.org/"` and escapes every character that could break out of a `<script>` tag. Interpolating the result into HTML is safe by construction.

```ts
import { toJsonLd } from "structured-data-generators";

const html = `<script type="application/ld+json">${toJsonLd(person)}</script>`;
```

Pass an array instead of a single schema and the nodes are wrapped in a `@graph`. See [Multi-node @graph](/docs/recipes/graph).

## Put it in the head

How the string reaches your `<head>` depends on your stack:

- [SvelteKit](/docs/recipes/sveltekit): `<svelte:head>` and the `{@html}` assembly
- [React & Next.js](/docs/recipes/react): `dangerouslySetInnerHTML` in a server component

Anywhere else, it's a plain string. Interpolate it into whatever produces your HTML, as in the serialize example above.

## Check your work

Paste a rendered page into the [validation tools](/docs/validation) to confirm search engines read what you meant to say.

## Versioning

This package follows [semantic versioning](https://semver.org). From 1.0.0 on, only major versions (x.0.0) can contain breaking changes. Until then, any 0.x version can contain them, including patch versions.

The [release notes](https://github.com/VIKTORVAV99/structured-data-generators/releases) list the changes in each version.
