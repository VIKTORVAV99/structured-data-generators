import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

const profilePageType = "ProfilePage" as const;

/**
 * A schema.org [`ProfilePage`](https://schema.org/ProfilePage), as built by
 * {@link createProfilePageSchema}.
 */
export interface ProfilePageSchema {
  "@type": typeof profilePageType;
  /** The page's node identifier, usually its canonical URL. */
  "@id"?: string;
  /** The page's canonical URL. */
  url?: string;
  /** A reference to the site the page belongs to. */
  isPartOf?: NodeRefSchema;
  /** When the page was created, as an ISO 8601 date-time. */
  dateCreated?: string;
  /** When the page last changed, as an ISO 8601 date-time. */
  dateModified?: string;
  /**
   * The [main entity](https://schema.org/mainEntity) the page presents, usually a
   * {@link PersonSchema} or an {@link OrganizationSchema}. It takes any node {@link toJsonLd}
   * serializes, or a reference to one.
   */
  mainEntity: StructuredDataSchema | NodeRefSchema;
}

/**
 * Builds a schema.org [`ProfilePage`](https://schema.org/ProfilePage) for an about or profile page
 * whose `mainEntity` is the person or organization it presents.
 *
 * @remarks
 * Put the full person or organization here and reference it by `@id` from every other page.
 *
 * `mainEntity` takes any node, or a reference to one, because schema.org's range for it is any
 * [`Thing`](https://schema.org/Thing). A profile page usually presents a {@link PersonSchema} or an
 * {@link OrganizationSchema}.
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
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * how the profile page anchors the person node
 *
 * @category Person
 */
export const createProfilePageSchema = (
  options: Omit<ProfilePageSchema, "@type">,
): ProfilePageSchema => ({ "@type": profilePageType, ...options });
