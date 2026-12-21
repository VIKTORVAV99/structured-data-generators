import type { CountrySchema } from "./country.js";
import type { PlaceSchema } from "./place.js";

const contactPointType = "ContactPoint" as const;

/**
 * A schema.org [`ContactPoint`](https://schema.org/ContactPoint), as built by
 * {@link createContactPointSchema}.
 */
export interface ContactPointSchema {
  "@type": typeof contactPointType;
  /** The contact point's node identifier, such as `"https://example.com/#support"`. */
  "@id"?: string;
  /**
   * The [kind of contact](https://schema.org/contactType) the point is for, such as
   * `"customer support"` or `"sales"`.
   */
  contactType?: string;
  /**
   * The contact point's [phone number](https://schema.org/telephone), with its country code, such
   * as `"+1-555-555-0100"`.
   */
  telephone?: string;
  /** The contact point's [email address](https://schema.org/email). */
  email?: string;
  /** The [URL](https://schema.org/url) of a page for reaching the contact point, such as a form. */
  url?: string;
  /**
   * The [area the contact point serves](https://schema.org/areaServed): text such as a country
   * code, a {@link PlaceSchema} or a {@link CountrySchema}, or an array of them.
   */
  areaServed?: string | PlaceSchema | CountrySchema | Array<string | PlaceSchema | CountrySchema>;
  /**
   * The [languages](https://schema.org/availableLanguage) the contact point supports, as language
   * names or IETF BCP 47 codes.
   */
  availableLanguage?: string | string[];
}

/**
 * Builds a schema.org [`ContactPoint`](https://schema.org/ContactPoint), a way to reach an
 * organization, such as a support line or a sales inbox.
 *
 * @remarks
 * Every field is optional. A contact point usually has a `contactType` and a `telephone` or an
 * `email`. Put one or more in an organization's `contactPoint`.
 *
 * @example
 * ```ts
 * const support = createContactPointSchema({
 *   contactType: "customer support",
 *   telephone: "+1-555-555-0100",
 *   email: "support@example.com",
 *   areaServed: ["US", "CA"],
 *   availableLanguage: ["English", "French"],
 * });
 * ```
 *
 * @see {@link createOrganizationSchema}, which takes contact points as `contactPoint`
 * @see {@link createCountrySchema} and {@link createPlaceSchema} for an `areaServed` node
 *
 * @category Organization
 */
export const createContactPointSchema = (
  options: Omit<ContactPointSchema, "@type">,
): ContactPointSchema => ({ "@type": contactPointType, ...options });
