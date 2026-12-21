import type { NodeRefSchema } from "./node-ref.js";
import type { PersonSchema } from "./person.js";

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
  /** The person the page is about. */
  mainEntity: PersonSchema;
}

/**
 * Builds a schema.org [`ProfilePage`](https://schema.org/ProfilePage) for an about or profile page
 * whose `mainEntity` is a person.
 *
 * @remarks
 * Put the full person here and reference it by `@id` from every other page.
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
 * @see {@link createPersonSchema} for the page's main entity
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * how the profile page anchors the person node
 *
 * @category Person
 */
export const createProfilePageSchema = (
  options: Omit<ProfilePageSchema, "@type">,
): ProfilePageSchema => ({ "@type": profilePageType, ...options });
