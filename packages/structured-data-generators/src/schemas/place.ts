import type { PostalAddressSchema } from "./postal-address.js";

import { idOf } from "../internal.js";
import { createPostalAddressSchema } from "./postal-address.js";

const placeType = "Place" as const;

/** A schema.org [`Place`](https://schema.org/Place), as built by {@link createPlaceSchema}. */
export interface PlaceSchema {
  "@type": typeof placeType;
  /** The place's node identifier, such as `"https://example.com/#office"`. */
  "@id"?: string;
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
 * @param options - Optional settings. `@id` sets the place's node identifier, emitted right after
 * `@type`. Without it, no `@id` key is emitted.
 *
 * @remarks
 * The place's address has only a locality and a country. An organization's `address` takes a fuller
 * one, built with {@link createPostalAddressSchema}.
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
  options?: {
    /** The place's node identifier. */
    "@id"?: string;
  },
): PlaceSchema => ({
  "@type": placeType,
  ...idOf(options),
  address: createPostalAddressSchema({ addressLocality, addressCountry }),
});
