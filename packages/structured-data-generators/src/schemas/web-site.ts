import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";

const webSiteType = "WebSite" as const;

/**
 * A schema.org [`WebSite`](https://schema.org/WebSite), as built by {@link createWebSiteSchema}.
 */
export interface WebSiteSchema {
  "@type": typeof webSiteType;
  /** The site's node identifier, such as `"https://example.com/#website"`. */
  "@id"?: string;
  /** The site's name. */
  name: string;
  /**
   * [Other names](https://schema.org/alternateName) the site goes by, such as an acronym or a
   * shorter form of `name`.
   */
  alternateName?: string | string[];
  /** The site's home page URL. */
  url: string;
  /** What the site is about. */
  description?: string;
  /** The site's language as an IETF BCP 47 tag, such as `"en"` or `"en-GB"`. */
  inLanguage?: string;
  /** Who made the site. */
  author?: PersonSchema | OrganizationSchema;
  /** Who publishes the site. */
  publisher?: PersonSchema | OrganizationSchema;
}

/**
 * Builds a schema.org [`WebSite`](https://schema.org/WebSite) node, the site-level entity that
 * other pages reference by `@id`.
 *
 * Declare it once, usually on the home page, with an `@id` that every other page points at
 * through `isPartOf`.
 *
 * @remarks
 * `inLanguage` takes an IETF BCP 47 language tag, such as `en` or `en-GB`.
 *
 * `author` and `publisher` take a full node, or a slim one with just `@id`, `name` and `url` when
 * the full node lives on another page.
 *
 * `alternateName` takes other names for the site, such as an acronym. As an optional note, Google's
 * [site names](https://developers.google.com/search/docs/appearance/site-names) read `name` and
 * `alternateName` from the home page's `WebSite` node.
 *
 * @example
 * ```ts
 * const website = createWebSiteSchema({
 *   "@id": "https://example.com/#website",
 *   name: "Example",
 *   alternateName: "EX",
 *   url: "https://example.com",
 *   inLanguage: "en",
 *   description: "What the site is about",
 *   author: createPersonSchema({ "@id": "https://example.com/#person", name: "Ada Lovelace" }),
 * });
 * ```
 *
 * @see {@link createWebPageSchema} for a page that is part of the site
 * @see {@link createNodeRef} for pointing at the site from other nodes
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for shipping
 * the site node alongside the page's own nodes
 *
 * @category Site & navigation
 */
export const createWebSiteSchema = (options: Omit<WebSiteSchema, "@type">): WebSiteSchema => ({
  "@type": webSiteType,
  ...options,
});
