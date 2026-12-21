/**
 * A bare `@id` reference to a node declared elsewhere in the graph, as built by
 * {@link createNodeRef}.
 */
export interface NodeRefSchema {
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
 * Fields that take a reference: `isPartOf` on {@link WebPageSchema}, {@link ProfilePageSchema},
 * {@link ArticleSchema} and {@link CollectionPageSchema}, and a {@link PersonSchema}'s
 * `mainEntityOfPage`.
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
