import type { DefinedTermSchema } from "./defined-term.js";
import type {
  EducationalOrganizationSchema,
  CollegeOrUniversitySchema,
  HighSchoolSchema,
} from "./educational-organization.js";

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
  /** The kind of credential, such as a degree or a certificate. */
  credentialCategory?: DefinedTermSchema;
  /** The level of the credential, such as `"Bachelor"`. */
  educationalLevel?: string;
  /** When the credential was issued, as an ISO 8601 date. */
  datePublished?: string;
  /** The institution that awards or recognizes the credential. */
  recognizedBy?: EducationalOrganizationSchema | CollegeOrUniversitySchema | HighSchoolSchema;
}

/**
 * Builds a schema.org
 * [`EducationalOccupationalCredential`](https://schema.org/EducationalOccupationalCredential) for
 * a degree, a diploma or a certificate.
 *
 * @remarks
 * Attach one or more to a person through `hasCredential`.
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
 * @see {@link createPersonSchema}, which takes credentials as `hasCredential`
 * @see {@link createDefinedTermSchema} for the credential's category
 * @see {@link createCollegeOrUniversitySchema} for the institution that recognizes it
 *
 * @category Education
 */
export const createEducationalCredentialSchema = (
  options: Omit<EducationalCredentialSchema, "@type">,
): EducationalCredentialSchema => ({ "@type": educationalCredentialType, ...options });
