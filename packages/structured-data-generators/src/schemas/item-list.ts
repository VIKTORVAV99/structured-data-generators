import type { ListItemSchema } from "./list-item.js";

import { toListItems } from "../internal.js";

const itemListType = "ItemList" as const;

/**
 * A schema.org [`ItemList`](https://schema.org/ItemList), as built by {@link createItemListSchema}
 * and {@link createUrlItemListSchema}.
 */
export interface ItemListSchema {
  "@type": typeof itemListType;
  /** How many items the list has. */
  numberOfItems?: number;
  /** The list's items, in order. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "item" | "url">[];
}

/** Wraps numbered `ListItem`s in an `ItemList` that counts them. */
const itemListOf = (itemListElement: ItemListSchema["itemListElement"]): ItemListSchema => ({
  "@type": itemListType,
  numberOfItems: itemListElement.length,
  itemListElement,
});

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) from item URLs, with positions and
 * `numberOfItems` filled in.
 *
 * Each URL becomes a [`ListItem`](https://schema.org/ListItem)'s `item`, in the order given.
 * Positions count from 1.
 *
 * @param urls - The URLs of the items, in the order the page lists them.
 *
 * @remarks
 * Pass the URLs the page actually lists. On a paginated listing, that is the current page's items.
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
export const createItemListSchema = (urls: string[]): ItemListSchema =>
  itemListOf(toListItems(urls, (item) => ({ item })));

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) whose items each carry their URL as
 * `url`, with positions and `numberOfItems` filled in.
 *
 * Each URL becomes a [`ListItem`](https://schema.org/ListItem)'s `url`, in the order given.
 * Positions count from 1. Each item carries only `@type`, `position` and `url`.
 *
 * @param urls - The URLs of the items' own pages, in the order the page lists them.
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
export const createUrlItemListSchema = (urls: string[]): ItemListSchema =>
  itemListOf(toListItems(urls, (url) => ({ url })));
