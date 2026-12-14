// The API reference is generated from the package's JSDoc by scripts/generate-api.ts, which writes
// src/lib/generated/ (gitignored). These are the shapes it writes.
import generated from "#lib/generated/api.json";

/** A factory in a category's list. */
export interface ApiEntry {
  name: string;
  path: string;
  /** The first paragraph of the factory's summary. */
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

/** A factory's page. */
export interface ApiPage extends ApiEntry {
  /** The lead as plain text, for the meta description. */
  description: string;
  introHtml: string;
  signatureHtml: string;
  /** "Fields" for an options object, "Parameters" for positional arguments. */
  fieldsHeading: string;
  fields: ApiField[];
  exampleHtml: string;
  outputHtml: string;
  remarksHtml: string;
  seeHtml: string;
}

/** API categories in sidebar order, each with its factories sorted by name. */
export const API_CATEGORIES: ApiCategory[] = generated.categories;
