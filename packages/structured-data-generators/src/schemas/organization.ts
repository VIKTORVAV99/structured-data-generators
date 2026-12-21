import type { ContactPointSchema } from "./contact-point.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { PlaceSchema } from "./place.js";
import type { PostalAddressSchema } from "./postal-address.js";

const organizationType = "Organization" as const;

/**
 * A schema.org [`Organization`](https://schema.org/Organization), as built by
 * {@link createOrganizationSchema}.
 */
export interface OrganizationSchema {
  "@type": typeof organizationType;
  /**
   * Canonical identifier for the organization node, such as `"https://example.com/#organization"`.
   * Other nodes can reference the same organization by this `@id` instead of repeating the data.
   */
  "@id"?: string;
  /** The organization's name. */
  name: string;
  /**
   * [Other names](https://schema.org/alternateName) the organization goes by, such as an acronym.
   */
  alternateName?: string | string[];
  /** The organization's official registered [legal name](https://schema.org/legalName). */
  legalName?: string;
  /** The organization's website. */
  url?: string;
  /** The organization's [logo](https://schema.org/logo), as an image URL or an {@link ImageObjectSchema}. */
  logo?: string | ImageObjectSchema;
  /** What the organization does. */
  description?: string;
  /** Where the organization is based, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
  /**
   * The organization's physical or mailing [address](https://schema.org/address), as text or a
   * {@link PostalAddressSchema}, or an array of them for an organization with several addresses.
   */
  address?: string | PostalAddressSchema | Array<string | PostalAddressSchema>;
  /**
   * The organization's [contact points](https://schema.org/contactPoint), such as a support line,
   * as one or more {@link ContactPointSchema} nodes.
   */
  contactPoint?: ContactPointSchema | ContactPointSchema[];
  /** The organization's [email address](https://schema.org/email). */
  email?: string;
  /**
   * The organization's [phone number](https://schema.org/telephone), with its country code, such as
   * `"+1-555-555-0100"`.
   */
  telephone?: string;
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
 * `logo` takes an image URL or an {@link ImageObjectSchema}, `address` takes a
 * {@link PostalAddressSchema}, and `contactPoint` takes {@link ContactPointSchema} nodes:
 *
 * ```ts
 * createOrganizationSchema({
 *   "@id": "https://example.com/#organization",
 *   name: "Example Corp",
 *   logo: createImageObjectSchema({ contentUrl: "https://example.com/logo.png" }),
 *   address: createPostalAddressSchema({ addressLocality: "London", addressCountry: "GB" }),
 *   contactPoint: createContactPointSchema({ contactType: "sales", email: "sales@example.com" }),
 * });
 * ```
 *
 * Give the node an `@id` so other nodes can reference it instead of repeating it.
 *
 * @example
 * ```ts
 * const org = createOrganizationSchema({
 *   name: "Wikimedia Foundation",
 *   alternateName: "WMF",
 *   legalName: "Wikimedia Foundation, Inc.",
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
 * @see {@link createPostalAddressSchema}, {@link createContactPointSchema} and
 * {@link createImageObjectSchema} for its address, contact points and logo
 * @see {@link createArticleSchema}, which takes an organization as `publisher`
 * @see {@link createProfilePageSchema} for a page that presents the organization
 *
 * @category Organization
 */
export const createOrganizationSchema = (
  options: Omit<OrganizationSchema, "@type">,
): OrganizationSchema => ({ "@type": organizationType, ...options });
