import type { ContactPointSchema } from "./contact-point.js";

const postalAddressType = "PostalAddress" as const;

/**
 * A schema.org [`PostalAddress`](https://schema.org/PostalAddress), as built by
 * {@link createPostalAddressSchema}, and the address of a {@link PlaceSchema}.
 */
export interface PostalAddressSchema extends Omit<ContactPointSchema, "@type"> {
  "@type": typeof postalAddressType;
  /** The address's node identifier, such as `"https://example.com/#address"`. */
  "@id"?: string;
  /** The [street address](https://schema.org/streetAddress), such as `"1 Example Street"`. */
  streetAddress?: string;
  /** The town or city, such as `"London"`. */
  addressLocality?: string;
  /**
   * The [region](https://schema.org/addressRegion) within the country, such as a state or a
   * county, as in `"CA"`.
   */
  addressRegion?: string;
  /** The [postal code](https://schema.org/postalCode), such as `"EC1A 1AA"`. */
  postalCode?: string;
  /** The country, preferably as a two-letter ISO 3166-1 alpha-2 code such as `"GB"`. */
  addressCountry?: string;
}

/**
 * Builds a schema.org [`PostalAddress`](https://schema.org/PostalAddress), a mailing address with a
 * street, a locality, a region, a postal code and a country.
 *
 * @remarks
 * A postal address is a kind of [`ContactPoint`](https://schema.org/ContactPoint) in schema.org, so
 * it takes every field {@link createContactPointSchema} does, such as the `telephone` of an office.
 *
 * @example
 * ```ts
 * const address = createPostalAddressSchema({
 *   streetAddress: "1 Example Street",
 *   addressLocality: "London",
 *   postalCode: "EC1A 1AA",
 *   addressCountry: "GB",
 * });
 * ```
 *
 * @see {@link createOrganizationSchema}, which takes an address as `address`
 * @see {@link createPlaceSchema}, which takes an address as `address`
 * @see {@link createEventSchema}, which takes an address as `location`
 * @see {@link createContactPointSchema} for contact details without an address
 *
 * @category Organization
 */
export const createPostalAddressSchema = (
  options: Omit<PostalAddressSchema, "@type">,
): PostalAddressSchema => ({ "@type": postalAddressType, ...options });
