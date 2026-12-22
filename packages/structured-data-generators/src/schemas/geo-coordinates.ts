import type { OrganizationSchema } from "./organization.js";
import type { PostalAddressSchema } from "./postal-address.js";

const geoCoordinatesType = "GeoCoordinates" as const;

/**
 * A schema.org [`GeoCoordinates`](https://schema.org/GeoCoordinates), as built by
 * {@link createGeoCoordinatesSchema}.
 */
export interface GeoCoordinatesSchema {
  "@type": typeof geoCoordinatesType;
  /** The coordinates' node identifier, such as `"https://example.com/#geo"`. */
  "@id"?: string;
  /**
   * The [latitude](https://schema.org/latitude) in WGS 84 degrees, such as `51.52`. As text, use `.`
   * as the decimal point.
   */
  latitude: number | string;
  /**
   * The [longitude](https://schema.org/longitude) in WGS 84 degrees, such as `-0.097`. It is negative
   * west of Greenwich. As text, use `.` as the decimal point.
   */
  longitude: number | string;
  /**
   * The [elevation](https://schema.org/elevation), as a number of meters such as `18`, or as text
   * with a unit such as `"59 ft"`.
   */
  elevation?: number | string;
  /**
   * The [address](https://schema.org/address) at the coordinates, as text or a
   * {@link PostalAddressSchema}, or an array of them.
   */
  address?: OrganizationSchema["address"];
  /**
   * The [country](https://schema.org/addressCountry) the coordinates are in, preferably as a
   * two-letter ISO 3166-1 alpha-2 code such as `"GB"`, or a {@link CountrySchema}.
   */
  addressCountry?: PostalAddressSchema["addressCountry"];
  /** The [postal code](https://schema.org/postalCode) at the coordinates, such as `"EC1A 1AA"`. */
  postalCode?: string;
}

/**
 * Builds a schema.org [`GeoCoordinates`](https://schema.org/GeoCoordinates), the latitude and
 * longitude of a place.
 *
 * @remarks
 * When the coordinates belong to a place or a business, its address usually goes on that node instead
 * of on the coordinates.
 *
 * @example
 * ```ts
 * const geo = createGeoCoordinatesSchema({ latitude: 51.52, longitude: -0.097 });
 * ```
 *
 * @see {@link createPostalAddressSchema} for an address
 *
 * @category Organization
 */
export const createGeoCoordinatesSchema = (
  options: Omit<GeoCoordinatesSchema, "@type">,
): GeoCoordinatesSchema => ({ "@type": geoCoordinatesType, ...options });
