import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const profilePageType = "ProfilePage" as const;

/**
 * A schema.org [`ProfilePage`](https://schema.org/ProfilePage), as built by
 * {@link createProfilePageSchema}.
 */
export interface ProfilePageSchema extends Omit<WebPageSchema, "@type" | "@id"> {
  "@type": typeof profilePageType;
  /** The page's node identifier, usually its canonical URL. */
  "@id"?: string;
  /** When the page was created, as an ISO 8601 date-time. */
  dateCreated?: string;
  /**
   * The [main entity](https://schema.org/mainEntity) the page presents, usually a
   * {@link PersonSchema} or an {@link OrganizationSchema}. schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, or a
   * reference to one.
   */
  mainEntity: StructuredDataSchema | NodeRefSchema;
}

/**
 * Builds a schema.org [`ProfilePage`](https://schema.org/ProfilePage) for an about or profile page
 * whose `mainEntity` is the person or organization it presents.
 *
 * @remarks
 * It takes every field {@link createWebPageSchema} does, but `mainEntity` is required and `@id` is
 * optional.
 *
 * Put the full person or organization here and reference it by `@id` from every other page.
 *
 * @example
 * ```ts
 * const profile = createProfilePageSchema({
 *   "@id": "https://example.com/about",
 *   url: "https://example.com/about",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 *   dateCreated: "2026-03-20T00:00:00.000Z",
 *   dateModified: "2026-07-29T00:00:00.000Z",
 *   mainEntity: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 * });
 * ```
 *
 * @see {@link createPersonSchema} and {@link createOrganizationSchema} for the page's main entity
 * @see {@link createInteractionCounterSchema} for a person's follower or like counts
 * @see {@link createWebPageSchema} for any other page
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * how the profile page anchors the person node
 *
 * @category Person
 */
export const createProfilePageSchema = (
  options: Omit<ProfilePageSchema, "@type">,
): ProfilePageSchema => ({ "@type": profilePageType, ...options });
