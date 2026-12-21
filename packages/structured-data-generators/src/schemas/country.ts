import { idOf } from "../internal.js";

const countryType = "Country" as const;

/**
 * A schema.org [`Country`](https://schema.org/Country), as built by {@link createCountrySchema}.
 */
export interface CountrySchema {
  "@type": typeof countryType;
  /** The country's node identifier, such as its Wikidata entity URL. */
  "@id"?: string;
  /** The country's name, such as `"United Kingdom"`. */
  name: string;
}

/**
 * Builds a schema.org [`Country`](https://schema.org/Country) node from its name, for fields such
 * as a person's `birthPlace`.
 *
 * @param name - The country's name, emitted as [`name`](https://schema.org/name).
 * @param options - Optional settings. `@id` sets the country's node identifier, emitted right
 * after `@type`. Without it, no `@id` key is emitted.
 *
 * @example
 * ```ts
 * const country = createCountrySchema("United Kingdom");
 * ```
 *
 * @see {@link createPlaceSchema} for a place with a locality
 * @see {@link createPersonSchema}, which takes a country as `birthPlace`
 * @see {@link createContactPointSchema}, which takes a country as `areaServed`
 *
 * @category Organization
 */
export const createCountrySchema = (
  name: string,
  options?: {
    /** The country's node identifier. */
    "@id"?: string;
  },
): CountrySchema => ({
  "@type": countryType,
  ...idOf(options),
  name,
});
