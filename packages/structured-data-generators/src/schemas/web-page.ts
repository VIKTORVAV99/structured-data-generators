import type { BreadcrumbListSchema } from "./breadcrumb-list.js";
import type { CollectionPageRefSchema } from "./collection-page.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { AnyCreativeWorkSchema, StructuredDataSchema } from "./structured-data-schema.js";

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
  /**
   * What the page is [part of](https://schema.org/isPartOf), such as its {@link WebSiteSchema}, its
   * {@link BlogSchema} or the {@link CollectionPageSchema} above it. schema.org's range is any
   * [`CreativeWork`](https://schema.org/CreativeWork) or a URL, so it takes any creative work, a
   * reference to one, a URL, or an array of them.
   */
  isPartOf?:
    | AnyCreativeWorkSchema
    | NodeRefSchema
    | CollectionPageRefSchema
    | string
    | Array<AnyCreativeWorkSchema | NodeRefSchema | CollectionPageRefSchema | string>;
  /** The page's [name](https://schema.org/name), usually its title. */
  name?: string;
  /** A short [description](https://schema.org/description) of the page. */
  description?: string;
  /**
   * The page's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"`.
   */
  inLanguage?: string | string[];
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
   * person. schema.org's range is any [`Thing`](https://schema.org/Thing), so it takes any node
   * {@link toJsonLd} serializes, or a reference to one.
   */
  mainEntity?: StructuredDataSchema | NodeRefSchema;
  /**
   * What the page is [about](https://schema.org/about). Like `mainEntity`, it takes any node or a
   * reference to one, or an array of them.
   */
  about?: StructuredDataSchema | NodeRefSchema | Array<StructuredDataSchema | NodeRefSchema>;
  /**
   * What the page [mentions](https://schema.org/mentions) but isn't necessarily about. Like
   * `about`, it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["about"];
}

/**
 * Builds a schema.org [`WebPage`](https://schema.org/WebPage) node for a single page, with a
 * required `@id`.
 *
 * It is mostly useful as an article's `mainEntityOfPage`, or as the page node that sits next to
 * the page's breadcrumbs.
 *
 * @remarks
 * For `isPartOf`, call {@link createWebSiteSchema} with just an `@id`, a `name` and a `url` when the
 * full site lives on another page. When it is in the same graph, {@link createNodeRef} is enough.
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/contact",
 *   url: "https://example.com/contact",
 *   name: "Contact",
 *   inLanguage: "en",
 *   isPartOf: createWebSiteSchema({
 *     "@id": "https://example.com/#website",
 *     name: "Example",
 *     url: "https://example.com",
 *   }),
 *   breadcrumb: createNodeRef("https://example.com/contact#breadcrumb"),
 * });
 * ```
 *
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see {@link createBreadcrumbListSchema} for the trail to the page
 * @see {@link createImageObjectSchema} for the page's primary image
 *
 * @category Site & navigation
 */
export const createWebPageSchema = (options: Omit<WebPageSchema, "@type">): WebPageSchema => ({
  "@type": webPageType,
  ...options,
});
