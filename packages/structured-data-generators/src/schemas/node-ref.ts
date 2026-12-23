import type { StructuredDataSchema } from "./structured-data-schema.js";

/** The names of the fields that any member of a union of nodes has. */
type FieldOf<Node> = Node extends unknown ? keyof Node : never;

// `@type` stays allowed below. Forbidding it would reject `{ "@type": "WebSite", "@id": "..." }` and
// stop `"@type" in node` from telling a node from a reference.

/**
 * A bare `@id` reference to a node declared elsewhere in the graph, as built by
 * {@link createNodeRef}.
 *
 * It can't have any other field that a node has, except `@type`, so a node of the wrong type or an
 * object with a missing `@type` doesn't pass as a reference.
 */
export interface NodeRefSchema extends Partial<
  Record<Exclude<FieldOf<StructuredDataSchema>, "@id" | "@type">, never>
> {
  /** The referenced node's `@id`. */
  "@id": string;
}

/**
 * Builds a bare `{ "@id": ... }` reference to a node declared elsewhere in a JSON-LD graph.
 *
 * References are the glue of multi-node graphs. JSON-LD consumers merge nodes that share an `@id`,
 * so a reference stands in for the full node.
 *
 * @param id - The referenced node's
 * [`@id`](https://www.w3.org/TR/json-ld11/#node-identifiers).
 *
 * @remarks
 * Every field that takes a node also takes a reference to one.
 *
 * A consumer that reads a page on its own can only resolve a reference to a node on the same page.
 * To tell it more about a node on another page, pass a slim node instead: call the node's factory
 * with just an `@id`, a `name` and a `url`. The factory adds the `@type`, which a node needs and a
 * reference doesn't.
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/about",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 * });
 * ```
 *
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for
 * declaring each node once and referencing it
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * one person node referenced from every page
 * @see {@link createWebSiteSchema}, the usual target of `isPartOf`
 *
 * @category Site & navigation
 */
export const createNodeRef = (id: string): NodeRefSchema => ({ "@id": id });
