import type { DefinedTermSchema } from "./defined-term.js";
import type { AnyOrganizationSchema } from "./structured-data-schema.js";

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
  credentialCategory?: string | DefinedTermSchema;
  /**
   * The [level](https://schema.org/educationalLevel) of the credential, such as `"Bachelor"`, as text,
   * a URL or a {@link DefinedTermSchema}.
   */
  educationalLevel?: string | DefinedTermSchema;
  /** When the credential was issued, as an ISO 8601 date. */
  datePublished?: string;
  /** The organization that awards or [recognizes](https://schema.org/recognizedBy) the credential. */
  recognizedBy?: AnyOrganizationSchema;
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
