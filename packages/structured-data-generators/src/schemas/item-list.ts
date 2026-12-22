import type { ListItemSchema } from "./list-item.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

import { idOf, toListItems } from "../internal.js";

const itemListType = "ItemList" as const;

/**
 * A schema.org [`ItemList`](https://schema.org/ItemList), as built by {@link createItemListSchema}
 * and {@link createUrlItemListSchema}.
 */
export interface ItemListSchema {
  "@type": typeof itemListType;
  /** The list's node identifier, such as `"https://example.com/blog#itemlist"`. */
  "@id"?: string;
  /** How many items the list has. */
  numberOfItems?: number;
  /** The list's items, in order. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "item" | "url">[];
}

/** Wraps numbered `ListItem`s in an `ItemList` that counts them. */
const itemListOf = (
  itemListElement: ItemListSchema["itemListElement"],
  options: { "@id"?: string } | undefined,
): ItemListSchema => ({
  "@type": itemListType,
  ...idOf(options),
  numberOfItems: itemListElement.length,
  itemListElement,
});

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) from item URLs, nodes or references,
 * with positions and `numberOfItems` filled in.
 *
 * Each entry becomes a [`ListItem`](https://schema.org/ListItem)'s
 * [`item`](https://schema.org/item) as it is, in the order given. Positions count from 1.
 *
 * @param items - The items, in the order the page lists them. Each one is a URL, any node
 * {@link toJsonLd} serializes, or a reference to one.
 * @param options - Optional settings. `@id` sets the list's node identifier, emitted right after
 * `@type`; without it, no `@id` key is emitted.
 *
 * @remarks
 * Pass the items the page actually lists. On a paginated listing, that is the current page's items.
 *
 * To list nodes from the same graph, such as a blog's posts, point at each one's `@id`:
 *
 * ```ts
 * createItemListSchema([{ "@id": "https://example.com/blog/a#article" }]);
 * ```
 *
 * @example
 * ```ts
 * const list = createItemListSchema([
 *   "https://example.com/blog/a",
 *   "https://example.com/blog/b",
 * ]);
 * ```
 *
 * @see {@link createUrlItemListSchema} for the same list with each URL as the item's `url`
 * @see {@link createCollectionPageSchema} for a listing page whose `mainEntity` is the list
 * @see {@link createBreadcrumbListSchema}, the other list-shaped factory
 *
 * @category Site & navigation
 */
export const createItemListSchema = (
  items: Array<string | StructuredDataSchema | NodeRefSchema>,
  options?: {
    /** The list's node identifier. */
    "@id"?: string;
  },
): ItemListSchema =>
  itemListOf(
    toListItems(items, (item) => ({ item })),
    options,
  );

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) whose items each carry their URL as
 * `url`, with positions and `numberOfItems` filled in.
 *
 * Each URL becomes a [`ListItem`](https://schema.org/ListItem)'s `url`, in the order given.
 * Positions count from 1. Each item carries only `@type`, `position` and `url`.
 *
 * @param urls - The URLs of the items' own pages, in the order the page lists them.
 * @param options - Optional settings. `@id` sets the list's node identifier, emitted right after
 * `@type`; without it, no `@id` key is emitted.
 *
 * @remarks
 * Use it on a summary page whose items are marked up in full on their own detail pages. The list
 * then only points at those pages.
 *
 * It differs from {@link createItemListSchema} in one key: that factory emits each URL as `item`,
 * this one as `url`.
 *
 * @example
 * ```ts
 * const list = createUrlItemListSchema([
 *   "https://example.com/recipes/a",
 *   "https://example.com/recipes/b",
 * ]);
 * ```
 *
 * @see {@link createItemListSchema} for the same list with each URL as the item's `item`
 * @see {@link createCollectionPageSchema} for a listing page whose `mainEntity` is the list
 * @see [Carousel structured data](https://developers.google.com/search/docs/appearance/structured-data/carousel)
 * for the summary-page list this builds
 *
 * @category Site & navigation
 */
export const createUrlItemListSchema = (
  urls: string[],
  options?: {
    /** The list's node identifier. */
    "@id"?: string;
  },
): ItemListSchema =>
  itemListOf(
    toListItems(urls, (url) => ({ url })),
    options,
  );
