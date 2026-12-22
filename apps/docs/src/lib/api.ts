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

/** A named type made only of string literals, such as `ItemAvailability`. */
export interface ApiValueType {
  /** Also the `id` of its list, which the fields table links to. */
  name: string;
  descriptionHtml: string;
  values: string[];
}

/** A named union of nodes, such as `AnyOrganizationSchema`. */
export interface ApiNodeUnion {
  /** Also the `id` of its list, which the fields table links to. */
  name: string;
  descriptionHtml: string;
  /** The interfaces in the union, each with the page of the factory that builds it. */
  members: { name: string; path: string }[];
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
  /** The named types in `inputs` whose values the page lists below the tables. */
  valueTypes: ApiValueType[];
  /** The unions of nodes in `inputs` whose members the page lists below the tables. */
  nodeUnions: ApiNodeUnion[];
  exampleHtml: string;
  outputHtml: string;
  remarksHtml: string;
  /** Which fields of which factories take what this factory returns. */
  usedByHtml: string;
  seeHtml: string;
}

/** API categories in sidebar order, each with its factories sorted by name. */
export const API_CATEGORIES: ApiCategory[] = generated.categories;
