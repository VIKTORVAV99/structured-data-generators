import type { DefinedTermSchema } from "./defined-term.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { AnyOrganizationSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const educationalCredentialType = "EducationalOccupationalCredential" as const;

/**
 * A schema.org
 * [`EducationalOccupationalCredential`](https://schema.org/EducationalOccupationalCredential), as
 * built by {@link createEducationalCredentialSchema}.
 */
export interface EducationalCredentialSchema {
  "@type": typeof educationalCredentialType;
  /** The credential's node identifier, such as `"https://example.com/#degree"`. */
  "@id"?: string;
  /** The credential's name, such as `"Bachelor of Science in Computer Science"`. */
  name: string;
  /**
   * The [kind of credential](https://schema.org/credentialCategory), such as a degree or a
   * certificate, as text, a URL or a {@link DefinedTermSchema}.
   */
  credentialCategory?: string | DefinedTermSchema | NodeRefSchema;
  /**
   * The [level](https://schema.org/educationalLevel) of the credential, such as `"Bachelor"`, as text,
   * a URL or a {@link DefinedTermSchema}.
   */
  educationalLevel?: string | DefinedTermSchema | NodeRefSchema;
  /** When the credential was issued, as an ISO 8601 date. */
  datePublished?: string;
  /**
   * One or more organizations that award or [recognize](https://schema.org/recognizedBy) the
   * credential.
   */
  recognizedBy?:
    | AnyOrganizationSchema
    | NodeRefSchema
    | Array<AnyOrganizationSchema | NodeRefSchema>;
  /**
   * What the credential is [part of](https://schema.org/isPartOf), such as a larger credential it counts towards. It takes any
   * creative work, a reference to one, a URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the credential is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the credential [mentions](https://schema.org/mentions) but isn't necessarily about. Like `about`,
   * it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
}

/**
 * Builds a schema.org
 * [`EducationalOccupationalCredential`](https://schema.org/EducationalOccupationalCredential) for
 * a degree, a diploma or a certificate.
 *
 * @example
 * ```ts
 * const degree = createEducationalCredentialSchema({
 *   name: "Bachelor of Arts in Mathematics",
 *   credentialCategory: createDefinedTermSchema({ name: "Degree", termCode: "BA" }),
 *   educationalLevel: "Bachelor",
 *   datePublished: "2024-06",
 *   recognizedBy: createCollegeOrUniversitySchema({
 *     name: "University of Cambridge",
 *     url: "https://www.cam.ac.uk",
 *   }),
 * });
 * ```
 *
 * @see {@link createDefinedTermSchema} for the credential's category
 * @see {@link createCollegeOrUniversitySchema} for the institution that recognizes it
 *
 * @category Education
 */
export const createEducationalCredentialSchema = (
  options: Omit<EducationalCredentialSchema, "@type">,
): EducationalCredentialSchema => ({ "@type": educationalCredentialType, ...options });
