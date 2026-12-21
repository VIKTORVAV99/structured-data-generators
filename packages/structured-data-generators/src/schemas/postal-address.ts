import type { postalAddressType } from "../internal.js";

/**
 * A schema.org [`PostalAddress`](https://schema.org/PostalAddress), the address of a
 * {@link PlaceSchema}.
 */
export interface PostalAddressSchema {
  "@type": typeof postalAddressType;
  /** The town or city, such as `"London"`. */
  addressLocality?: string;
  /** The country, preferably as a two-letter ISO 3166-1 alpha-2 code such as `"GB"`. */
  addressCountry?: string;
}
