import type { NodeRefSchema } from "./node-ref.js";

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
 * site.
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/contact",
 *   url: "https://example.com/contact",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 * });
 * ```
 *
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see {@link createArticleSchema}, which takes a page as `mainEntityOfPage`
 * @see {@link createBreadcrumbListSchema} for the trail to the page
 *
 * @category Site & navigation
 */
export const createWebPageSchema = (options: Omit<WebPageSchema, "@type">): WebPageSchema => ({
  "@type": webPageType,
  ...options,
});
