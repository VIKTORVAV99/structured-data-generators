// The API reference is generated from the package's JSDoc by scripts/generate-api.ts, which writes
// src/lib/generated/ (gitignored). These are the shapes it writes.
import generated from "#lib/generated/api.json";

/** A factory in a category's list. */
export interface ApiEntry {
  name: string;
  path: string;
  /** The summary's first paragraph, lowercased to follow the name: "createX builds a …". */
  leadHtml: string;
}

/** A `@category`, with its hand-written overview page at `path`. */
export interface ApiCategory {
  title: string;
  path: string;
  entries: ApiEntry[];
}

/** A row of a factory's fields or parameters table. */
export interface ApiField {
  name: string;
  /** The property's schema.org or JSON-LD definition; parameters have none. */
  href?: string;
  typeHtml: string;
  required: boolean;
  descriptionHtml: string;
}

/** What one of a factory's signatures takes. */
export interface ApiInput {
  /** Whether `fields` lists an options object's properties, rather than positional parameters. */
  takesOptions: boolean;
  fields: ApiField[];
}

/** A factory's page. */
export interface ApiPage {
  /** The route's `[category]` param. */
  category: string;
  /** The route's `[slug]` param. */
  slug: string;
  name: string;
  /** The summary's first paragraph as plain text, for the meta description. */
  description: string;
  introHtml: string;
  signatureHtml: string;
  /** One per signature: a factory has several when it is overloaded. */
  inputs: ApiInput[];
  exampleHtml: string;
  outputHtml: string;
  remarksHtml: string;
  seeHtml: string;
}

/** API categories in sidebar order, each with its factories sorted by name. */
export const API_CATEGORIES: ApiCategory[] = generated.categories;
