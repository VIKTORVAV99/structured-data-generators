import type { ArticleSchema } from "./article.js";
import type { WebPageSchema } from "./web-page.js";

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
  /**
   * The site's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"` or
   * `"en-GB"`.
   */
  inLanguage?: string | string[];
  /** Who [made](https://schema.org/author) the site: one or more people or organizations. */
  author?: ArticleSchema["author"];
  /** Who [publishes](https://schema.org/publisher) the site: one or more people or organizations. */
  publisher?: ArticleSchema["publisher"];
  /**
   * What the site is [part of](https://schema.org/isPartOf), such as the larger
   * {@link WebSiteSchema} it is a section of. It takes any creative work, a reference to one, a
   * URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the site is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the site [mentions](https://schema.org/mentions) but isn't necessarily about. Like
   * `about`, it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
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
 * `author` and `publisher` take a full node, or a slim one when the full node lives on another page:
 * call its factory with just an `@id`, a `name` and a `url`. When it is in the same graph,
 * {@link createNodeRef} is enough.
 *
 * Google's [site names](https://developers.google.com/search/docs/appearance/site-names) read
 * `name` and `alternateName` from the home page's `WebSite` node.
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
