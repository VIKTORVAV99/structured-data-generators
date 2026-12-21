import type { BreadcrumbListSchema } from "./breadcrumb-list.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

const webPageType = "WebPage" as const;

/**
 * A schema.org [`WebPage`](https://schema.org/WebPage), as built by {@link createWebPageSchema}.
 */
export interface WebPageSchema {
  "@type": typeof webPageType;
  /** The page's node identifier, usually its canonical URL. */
  "@id": string;
  /** The page's canonical URL. */
  url?: string;
  /** A reference to the site the page belongs to. */
  isPartOf?: NodeRefSchema;
  /** The page's [name](https://schema.org/name), usually its title. */
  name?: string;
  /** A short [description](https://schema.org/description) of the page. */
  description?: string;
  /**
   * The page's [language](https://schema.org/inLanguage) as an IETF BCP 47 tag, such as `"en"`.
   */
  inLanguage?: string;
  /**
   * The page's [breadcrumb](https://schema.org/breadcrumb) trail, as a
   * {@link BreadcrumbListSchema}, a reference to one, or text such as `"Books > Fiction"`.
   */
  breadcrumb?: string | BreadcrumbListSchema | NodeRefSchema;
  /**
   * The page's [primary image](https://schema.org/primaryImageOfPage), as an
   * {@link ImageObjectSchema} or a reference to one.
   */
  primaryImageOfPage?: ImageObjectSchema | NodeRefSchema;
  /**
   * When the page was [first published](https://schema.org/datePublished), as an ISO 8601 date or
   * date-time.
   */
  datePublished?: string;
  /**
   * When the page [last changed](https://schema.org/dateModified), as an ISO 8601 date or
   * date-time.
   */
  dateModified?: string;
  /**
   * The [main entity](https://schema.org/mainEntity) the page is about, such as an article or a
   * person: any node {@link toJsonLd} serializes, or a reference to one.
   */
  mainEntity?: StructuredDataSchema | NodeRefSchema;
  /**
   * What the page is [about](https://schema.org/about): one or more nodes {@link toJsonLd}
   * serializes, or references to them.
   */
  about?: StructuredDataSchema | NodeRefSchema | Array<StructuredDataSchema | NodeRefSchema>;
}

/**
 * Builds a schema.org [`WebPage`](https://schema.org/WebPage) node for a single page, with a
 * required `@id`.
 *
 * It is mostly useful as an article's `mainEntityOfPage`, or as the page node that sits next to
 * the page's breadcrumbs.
 *
 * @remarks
 * Point `isPartOf` at the site node's `@id` with {@link createNodeRef} instead of repeating the
 * site. `breadcrumb` and `primaryImageOfPage` take a full node or a reference to one declared
 * elsewhere in the graph.
 *
 * `mainEntity` and `about` take any node, or a reference to one, because schema.org's range for
 * both is any [`Thing`](https://schema.org/Thing).
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/contact",
 *   url: "https://example.com/contact",
 *   name: "Contact",
 *   inLanguage: "en",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 *   breadcrumb: createNodeRef("https://example.com/contact#breadcrumb"),
 * });
 * ```
 *
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see {@link createArticleSchema}, which takes a page as `mainEntityOfPage`
 * @see {@link createBreadcrumbListSchema} for the trail to the page
 * @see {@link createImageObjectSchema} for the page's primary image
 *
 * @category Site & navigation
 */
export const createWebPageSchema = (options: Omit<WebPageSchema, "@type">): WebPageSchema => ({
  "@type": webPageType,
  ...options,
});
