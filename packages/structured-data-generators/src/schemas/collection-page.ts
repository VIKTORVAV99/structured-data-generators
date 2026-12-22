import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const collectionPageType = "CollectionPage" as const;

/**
 * A minimal schema.org [`CollectionPage`](https://schema.org/CollectionPage) reference, as built by
 * {@link createCollectionPageRefSchema}.
 */
export interface CollectionPageRefSchema {
  "@type": typeof collectionPageType;
  /** The listing's URL. */
  url: string;
}

/**
 * Builds a minimal schema.org [`CollectionPage`](https://schema.org/CollectionPage) reference, a
 * type and a URL, for the `isPartOf` of a page or a post that sits under the listing.
 *
 * @param url - The listing's URL, emitted as [`url`](https://schema.org/url).
 *
 * @remarks
 * Unlike {@link createNodeRef}, the reference carries a type and a URL instead of an `@id`, so it
 * works when the listing has no `@id`.
 *
 * @example
 * ```ts
 * const tagPage = createCollectionPageSchema({
 *   name: "#typescript",
 *   url: "https://example.com/blog/tag/typescript",
 *   mainEntity: createItemListSchema(["https://example.com/blog/first-post"]),
 *   isPartOf: [
 *     createCollectionPageRefSchema("https://example.com/blog"),
 *     createNodeRef("https://example.com/#website"),
 *   ],
 * });
 * ```
 *
 * @see {@link createCollectionPageSchema} for the listing that points at its parent
 * @see {@link createNodeRef} for referencing a node by `@id` instead
 *
 * @category Site & navigation
 */
export const createCollectionPageRefSchema = (url: string): CollectionPageRefSchema => ({
  "@type": collectionPageType,
  url,
});

/**
 * A schema.org [`CollectionPage`](https://schema.org/CollectionPage), as built by
 * {@link createCollectionPageSchema}.
 */
export interface CollectionPageSchema extends Omit<WebPageSchema, "@type" | "@id"> {
  "@type": typeof collectionPageType;
  /** The listing's node identifier, usually its canonical URL. */
  "@id"?: string;
  /** The listing's title. */
  name: string;
  /** What the listing shows. */
  description?: string;
  /** The listing's canonical URL. */
  url: string;
  /**
   * The [main entity](https://schema.org/mainEntity) of the page, usually the
   * {@link ItemListSchema} of what it lists. schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, such as
   * the {@link BlogSchema} a page is about, or a reference to one.
   */
  mainEntity: StructuredDataSchema | NodeRefSchema;
  /**
   * What the listing is about, such as a tag page's tag, as any node or a reference to one, or an
   * array of them.
   */
  about?: WebPageSchema["about"];
}

/**
 * Builds a schema.org [`CollectionPage`](https://schema.org/CollectionPage) node for a listing
 * page, such as a blog index or a tag page.
 *
 * Its `mainEntity` is usually an {@link ItemListSchema} of what the page lists.
 *
 * @remarks
 * It takes every field {@link createWebPageSchema} does, but `name`, `url` and `mainEntity` are
 * required and `@id` is optional.
 *
 * A tag page can set `about` to a {@link DefinedTermSchema} for its tag, and `isPartOf` to the
 * {@link BlogSchema} whose posts it lists.
 *
 * @example
 * ```ts
 * const listing = createCollectionPageSchema({
 *   inLanguage: "en",
 *   name: "Blog",
 *   description: "All posts",
 *   url: "https://example.com/blog",
 *   mainEntity: createItemListSchema([
 *     "https://example.com/blog/first-post",
 *     "https://example.com/blog/second-post",
 *   ]),
 *   isPartOf: createWebSiteSchema({
 *     "@id": "https://example.com/#website",
 *     name: "Example",
 *     url: "https://example.com",
 *   }),
 * });
 * ```
 *
 * @see {@link createItemListSchema} for the list of items on the page
 * @see {@link createCollectionPageRefSchema} for pointing at a parent listing that has no `@id`
 * @see {@link createDefinedTermSchema} for the subject of a tag page
 * @see {@link createWebPageSchema} for a page that isn't a listing
 *
 * @category Site & navigation
 */
export const createCollectionPageSchema = (
  options: Omit<CollectionPageSchema, "@type">,
): CollectionPageSchema => ({ "@type": collectionPageType, ...options });
