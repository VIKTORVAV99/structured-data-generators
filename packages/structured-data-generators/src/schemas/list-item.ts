import type { listItemType } from "../internal.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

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
  /**
   * The [thing the entry stands for](https://schema.org/item), as its URL, any node
   * {@link toJsonLd} serializes, or a reference to one.
   */
  item?: string | StructuredDataSchema | NodeRefSchema;
}
