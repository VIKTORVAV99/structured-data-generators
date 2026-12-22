import type { PostalAddressSchema } from "./postal-address.js";

import { idOf } from "../internal.js";
import { createPostalAddressSchema } from "./postal-address.js";

const placeType = "Place" as const;

/** A schema.org [`Place`](https://schema.org/Place), as built by {@link createPlaceSchema}. */
export interface PlaceSchema {
  "@type": typeof placeType;
  /** The place's node identifier, such as `"https://example.com/#office"`. */
  "@id"?: string;
  /** The place's [name](https://schema.org/name), such as `"Example Hall"`. */
  name?: string;
  /**
   * The place's [address](https://schema.org/address), as text or a {@link PostalAddressSchema}.
   */
  address?: string | PostalAddressSchema;
  /** The place's website, as its [URL](https://schema.org/url). */
  url?: string;
  /**
   * The place's [phone number](https://schema.org/telephone), with its country code, such as
   * `"+44-20-7946-0000"`.
   */
  telephone?: string;
}

/**
 * Builds a schema.org [`Place`](https://schema.org/Place), such as a venue, an office or a city.
 *
 * Pass an options object, or only a locality and a country code when that is all the place needs.
 *
 * @example
 * ```ts
 * const city = createPlaceSchema("London", "GB");
 *
 * const venue = createPlaceSchema({
 *   name: "Example Hall",
 *   address: createPostalAddressSchema({
 *     streetAddress: "1 Example Street",
 *     addressLocality: "London",
 *     postalCode: "EC1A 1AA",
 *     addressCountry: "GB",
 *   }),
 *   url: "https://hall.example.com",
 *   telephone: "+44-20-7946-0000",
 * });
 * ```
 *
 * @see {@link createPostalAddressSchema} for the place's address
 * @see {@link createCountrySchema} when only the country is known
 * @see {@link createEventSchema}, {@link createOrganizationSchema} and
 * {@link createEducationalOrganizationSchema}, which take a place as `location`
 * @see {@link createPersonSchema}, which takes a place as `homeLocation` or `birthPlace`
 * @see {@link createVirtualLocationSchema} for somewhere online
 *
 * @category Organization
 */
export function createPlaceSchema(options: Omit<PlaceSchema, "@type">): PlaceSchema;
/**
 * Builds a schema.org [`Place`](https://schema.org/Place) with a
 * [`PostalAddress`](https://schema.org/PostalAddress) from a locality and a country code.
 *
 * @param addressLocality - The town or city, emitted as the address's
 * [`addressLocality`](https://schema.org/addressLocality).
 * @param addressCountry - The country, emitted as the address's
 * [`addressCountry`](https://schema.org/addressCountry). schema.org recommends a two-letter
 * ISO 3166-1 alpha-2 code, such as `"GB"`.
 * @param options - Optional settings. `@id` sets the place's node identifier, emitted right after
 * `@type`. Without it, no `@id` key is emitted.
 *
 * @category Organization
 */
export function createPlaceSchema(
  addressLocality: string,
  addressCountry: string,
  options?: {
    /** The place's node identifier. */
    "@id"?: string;
  },
): PlaceSchema;
export function createPlaceSchema(
  place: string | Omit<PlaceSchema, "@type">,
  addressCountry?: string,
  options?: { "@id"?: string },
): PlaceSchema {
  if (place && typeof place === "object") return { "@type": placeType, ...place };
  return {
    "@type": placeType,
    ...idOf(options),
    address: createPostalAddressSchema({ addressLocality: place, addressCountry }),
  };
}
