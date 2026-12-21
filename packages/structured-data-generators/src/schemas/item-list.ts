import type { ListItemSchema } from "./list-item.js";

import { listItemType } from "../internal.js";

const itemListType = "ItemList" as const;

/**
 * A schema.org [`ItemList`](https://schema.org/ItemList), as built by {@link createItemListSchema}.
 */
export interface ItemListSchema {
  "@type": typeof itemListType;
  /** How many items the list has. */
  numberOfItems?: number;
  /** The list's items, in order. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "item" | "url">[];
}

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) from item URLs, with positions and
 * `numberOfItems` filled in.
 *
 * Each URL becomes a [`ListItem`](https://schema.org/ListItem)'s `item`, in the order given.
 * Positions count from 1. Pass `{ itemKey: "url" }` to emit `url` instead of `item`.
 *
 * @param urls - The URLs of the items, in the order the page lists them.
 * @param options - Optional settings. `itemKey` picks which key carries each URL: `"item"`
 * (the default) or `"url"`.
 *
 * @remarks
 * Pass the URLs the page actually lists. On a paginated listing, that is the current page's items.
 *
 * Use `{ itemKey: "url" }` on a summary page whose items are marked up in full on their own
 * detail pages. Each `ListItem` then carries only `@type`, `position` and `url`:
 *
 * ```ts
 * createItemListSchema(["https://example.com/blog/a"], { itemKey: "url" });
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
 * @see {@link createCollectionPageSchema} for a listing page whose `mainEntity` is the list
 * @see {@link createBreadcrumbListSchema}, the other list-shaped factory
 * @see [Carousel structured data](https://developers.google.com/search/docs/appearance/structured-data/carousel)
 * for the summary-page list that `{ itemKey: "url" }` builds
 *
 * @category Site & navigation
 */
export const createItemListSchema = (
  urls: string[],
  options?: {
    /** The key that carries each URL: `"item"` (the default) or `"url"`. */
    itemKey?: "item" | "url";
  },
): ItemListSchema => {
  const itemKey = options?.itemKey ?? "item";
  return {
    "@type": itemListType,
    numberOfItems: urls.length,
    itemListElement: urls.map((url, i) => ({
      "@type": listItemType,
      position: i + 1,
      ...(itemKey === "url" ? { url } : { item: url }),
    })),
  };
};
