import type { ArticleSchema } from "./article.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { PostalAddressSchema } from "./postal-address.js";
import type { ProductSchema } from "./product.js";
import type { AnyContactPointSchema, AnyPlaceSchema } from "./structured-data-schema.js";
import type { VirtualLocationSchema } from "./virtual-location.js";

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
  logo?: string | ImageObjectSchema | NodeRefSchema;
  /**
   * One or more [images](https://schema.org/image) of the organization, such as its building or its
   * team, as URLs or {@link ImageObjectSchema} nodes.
   */
  image?: ArticleSchema["image"];
  /** What the organization does. */
  description?: string;
  /**
   * Where the organization [is](https://schema.org/location), as free text, a {@link PlaceSchema}, a
   * {@link PostalAddressSchema} or a {@link VirtualLocationSchema}.
   */
  location?: string | AnyPlaceSchema | PostalAddressSchema | VirtualLocationSchema | NodeRefSchema;
  /**
   * The organization's physical or mailing [address](https://schema.org/address), as text or a
   * {@link PostalAddressSchema}, or an array of them for an organization with several addresses.
   */
  address?:
    | string
    | PostalAddressSchema
    | NodeRefSchema
    | Array<string | PostalAddressSchema | NodeRefSchema>;
  /**
   * The organization's [contact points](https://schema.org/contactPoint), such as a support line,
   * as one or more {@link ContactPointSchema} nodes.
   */
  contactPoint?:
    | AnyContactPointSchema
    | NodeRefSchema
    | Array<AnyContactPointSchema | NodeRefSchema>;
  /** The organization's [email address](https://schema.org/email). */
  email?: string;
  /**
   * The organization's [phone number](https://schema.org/telephone), with its country code, such as
   * `"+1-555-555-0100"`.
   */
  telephone?: string;
  /** The organization's [average rating](https://schema.org/aggregateRating). */
  aggregateRating?: ProductSchema["aggregateRating"];
  /** One or more [reviews](https://schema.org/review) of the organization. */
  review?: ProductSchema["review"];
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
 * @see {@link createProfilePageSchema} for a page that presents the organization
 *
 * @category Organization
 */
export const createOrganizationSchema = (
  options: Omit<OrganizationSchema, "@type">,
): OrganizationSchema => ({ "@type": organizationType, ...options });
