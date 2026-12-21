import type { listItemType } from "../internal.js";

/**
 * A schema.org [`ListItem`](https://schema.org/ListItem), one entry of an {@link ItemListSchema} or
 * a {@link BreadcrumbListSchema}.
 */
export interface ListItemSchema {
  "@type": typeof listItemType;
  /** The item's position in the list, counting from 1. */
  position: number;
  /** The item's display name. */
  name?: string;
  /** The item's URL. */
  url?: string;
  /** The URL of the thing the item stands for. */
  item?: string;
}
