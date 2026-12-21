import type { PostalAddressSchema } from "./postal-address.js";

import { postalAddressType } from "../internal.js";

const placeType = "Place" as const;

/** A schema.org [`Place`](https://schema.org/Place), as built by {@link createPlaceSchema}. */
export interface PlaceSchema {
  "@type": typeof placeType;
  /** The place's postal address. */
  address: PostalAddressSchema;
}

/**
 * Builds a schema.org [`Place`](https://schema.org/Place) with a
 * [`PostalAddress`](https://schema.org/PostalAddress) from a locality and a country code.
 *
 * The arguments are positional, because a locality and a country are all a postal-address place
 * usually needs.
 *
 * @param addressLocality - The town or city, emitted as the address's
 * [`addressLocality`](https://schema.org/addressLocality).
 * @param addressCountry - The country, emitted as the address's
 * [`addressCountry`](https://schema.org/addressCountry). schema.org recommends a two-letter
 * ISO 3166-1 alpha-2 code, such as `"GB"`.
 *
 * @example
 * ```ts
 * const place = createPlaceSchema("London", "GB");
 * ```
 *
 * @see {@link createCountrySchema} when only the country is known
 * @see {@link createOrganizationSchema} and {@link createEducationalOrganizationSchema}, which take a
 * place as `location`
 * @see {@link createPersonSchema}, which takes a place as `homeLocation` or `birthPlace`
 *
 * @category Organization
 */
export const createPlaceSchema = (
  addressLocality: string,
  addressCountry: string,
): PlaceSchema => ({
  "@type": placeType,
  address: { "@type": postalAddressType, addressLocality, addressCountry },
});
