import type { PlaceSchema } from "./place.js";

const organizationType = "Organization" as const;

/**
 * A schema.org [`Organization`](https://schema.org/Organization), as built by
 * {@link createOrganizationSchema}.
 */
export interface OrganizationSchema {
  "@type": typeof organizationType;
  /** The organization's name. */
  name: string;
  /** The organization's website. */
  url?: string;
  /** What the organization does. */
  description?: string;
  /** Where the organization is based, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
  /** Pages that unambiguously identify the organization, such as its Wikidata entry. */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`Organization`](https://schema.org/Organization) node for an employer, a
 * publisher or a company.
 *
 * @remarks
 * `sameAs` with a Wikidata entry is the strongest disambiguation signal you can send.
 *
 * @example
 * ```ts
 * const org = createOrganizationSchema({
 *   name: "Wikimedia Foundation",
 *   url: "https://wikimediafoundation.org",
 *   description: "Nonprofit that hosts Wikipedia",
 *   location: createPlaceSchema("San Francisco", "US"),
 *   sameAs: [
 *     "https://www.wikidata.org/wiki/Q180",
 *     "https://en.wikipedia.org/wiki/Wikimedia_Foundation",
 *   ],
 * });
 * ```
 *
 * @see {@link createEmployeeRoleSchema} for a dated role at the organization
 * @see {@link createPlaceSchema} for the organization's location
 * @see {@link createArticleSchema}, which takes an organization as `publisher`
 *
 * @category Organization
 */
export const createOrganizationSchema = (
  options: Omit<OrganizationSchema, "@type">,
): OrganizationSchema => ({ "@type": organizationType, ...options });
