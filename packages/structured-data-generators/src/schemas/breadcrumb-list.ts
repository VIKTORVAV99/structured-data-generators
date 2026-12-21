import type { ListItemSchema } from "./list-item.js";

import { idOf, toListItems } from "../internal.js";

const breadcrumbListType = "BreadcrumbList" as const;

/**
 * A schema.org [`BreadcrumbList`](https://schema.org/BreadcrumbList), as built by
 * {@link createBreadcrumbListSchema}.
 */
export interface BreadcrumbListSchema {
  "@type": typeof breadcrumbListType;
  /** The trail's node identifier, such as `"https://example.com/blog#breadcrumb"`. */
  "@id"?: string;
  /** The crumbs, in order from the site root to the current page. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "name" | "item">[];
}

/**
 * Builds a schema.org [`BreadcrumbList`](https://schema.org/BreadcrumbList) from name and URL
 * pairs, with positions numbered for you.
 *
 * Each entry becomes a [`ListItem`](https://schema.org/ListItem). Positions count from 1, and each
 * `url` becomes the item's `item`.
 *
 * @param items - The trail in order, from the site root to the current page.
 * @param options - Optional settings. `@id` sets the trail's node identifier, emitted right after
 * `@type`, so a page's `breadcrumb` can reference it. Without it, no `@id` key is emitted.
 *
 * @remarks
 * An entry without `url` gets no `item` key at all. Leave `url` off the last crumb, because the
 * current page shouldn't link to itself.
 *
 * @example
 * ```ts
 * const crumbs = createBreadcrumbListSchema([
 *   { name: "Home", url: "https://example.com" },
 *   { name: "Blog", url: "https://example.com/blog" },
 *   { name: "Current post" },
 * ]);
 * ```
 *
 * @see [Breadcrumbs](https://structured-data-generators.com/docs/recipes/breadcrumbs) for deriving
 * the trail from your routing
 * @see {@link createWebPageSchema} for the page the trail leads to
 * @see {@link createItemListSchema}, the other list-shaped factory
 *
 * @category Site & navigation
 */
export const createBreadcrumbListSchema = (
  items: { name: string; url?: string }[],
  options?: {
    /** The trail's node identifier. */
    "@id"?: string;
  },
): BreadcrumbListSchema => ({
  "@type": breadcrumbListType,
  ...idOf(options),
  itemListElement: toListItems(items, (entry) => ({
    name: entry.name,
    ...(entry.url && { item: entry.url }),
  })),
});
