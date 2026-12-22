import type { OrganizationSchema } from "./organization.js";

const educationalOrganizationType = "EducationalOrganization" as const;
const collegeOrUniversityType = "CollegeOrUniversity" as const;
const highSchoolType = "HighSchool" as const;

/**
 * A schema.org [`EducationalOrganization`](https://schema.org/EducationalOrganization), as built
 * by {@link createEducationalOrganizationSchema}.
 */
export interface EducationalOrganizationSchema extends Omit<OrganizationSchema, "@type"> {
  "@type": typeof educationalOrganizationType;
  /**
   * Canonical identifier for the organization node, such as `"https://example.com/#academy"`. Other
   * nodes can reference the same organization by this `@id`.
   */
  "@id"?: string;
}

/**
 * Builds a generic schema.org
 * [`EducationalOrganization`](https://schema.org/EducationalOrganization) for an academy, a
 * bootcamp or a training provider.
 *
 * Use it for anything that is neither a college or university nor a high school.
 *
 * @remarks
 * It takes every field {@link createOrganizationSchema} does.
 * {@link createCollegeOrUniversitySchema} and {@link createHighSchoolSchema} take the same fields;
 * only `@type` differs. Pick the most specific one.
 *
 * Use it as a person's `alumniOf` or a credential's `recognizedBy`.
 *
 * @example
 * ```ts
 * const academy = createEducationalOrganizationSchema({
 *   name: "Example Coding Academy",
 *   url: "https://academy.example.com",
 * });
 * ```
 *
 * @see {@link createCollegeOrUniversitySchema} for higher education
 * @see {@link createHighSchoolSchema} for secondary schools
 * @see {@link createEducationalCredentialSchema} for a credential it awards
 *
 * @category Education
 */
export const createEducationalOrganizationSchema = (
  options: Omit<EducationalOrganizationSchema, "@type">,
): EducationalOrganizationSchema => ({ "@type": educationalOrganizationType, ...options });

/**
 * A schema.org [`CollegeOrUniversity`](https://schema.org/CollegeOrUniversity), as built by
 * {@link createCollegeOrUniversitySchema}.
 */
export interface CollegeOrUniversitySchema extends Omit<EducationalOrganizationSchema, "@type"> {
  "@type": typeof collegeOrUniversityType;
  /**
   * Canonical identifier for the institution node, such as `"https://example.com/#university"`. Other
   * nodes can reference the same institution by this `@id`.
   */
  "@id"?: string;
  /** The institution's name. */
  name: string;
  /** The institution's website. */
  url?: string;
  /** Pages that unambiguously identify the institution, such as its Wikidata entry. */
  sameAs?: string[];
  /** Where the institution is, as free text or a {@link PlaceSchema}. */
  location?: OrganizationSchema["location"];
}

/**
 * Builds a schema.org [`CollegeOrUniversity`](https://schema.org/CollegeOrUniversity) node, the
 * most specific type for a higher-education institution.
 *
 * @remarks
 * It takes every field {@link createOrganizationSchema} does.
 * {@link createEducationalOrganizationSchema} and {@link createHighSchoolSchema} take the same
 * fields; only `@type` differs.
 *
 * Use it as a person's `alumniOf` or a credential's `recognizedBy`.
 *
 * @example
 * ```ts
 * const university = createCollegeOrUniversitySchema({
 *   name: "University of Cambridge",
 *   url: "https://www.cam.ac.uk",
 *   location: createPlaceSchema("Cambridge", "GB"),
 *   sameAs: ["https://www.wikidata.org/wiki/Q35794"],
 * });
 * ```
 *
 * @see {@link createEducationalCredentialSchema} for a degree it awards
 * @see {@link createPersonSchema}, which takes it as `alumniOf`
 * @see {@link createEducationalOrganizationSchema} for other kinds of school
 *
 * @category Education
 */
export const createCollegeOrUniversitySchema = (
  options: Omit<CollegeOrUniversitySchema, "@type">,
): CollegeOrUniversitySchema => ({ "@type": collegeOrUniversityType, ...options });

/**
 * A schema.org [`HighSchool`](https://schema.org/HighSchool), as built by
 * {@link createHighSchoolSchema}.
 */
export interface HighSchoolSchema extends Omit<EducationalOrganizationSchema, "@type"> {
  "@type": typeof highSchoolType;
  /**
   * Canonical identifier for the school node, such as `"https://example.com/#school"`. Other
   * nodes can reference the same school by this `@id`.
   */
  "@id"?: string;
  /** The school's name. */
  name: string;
  /** The school's website. */
  url?: string;
  /** Pages that unambiguously identify the school, such as its Wikidata entry. */
  sameAs?: string[];
  /** Where the school is, as free text or a {@link PlaceSchema}. */
  location?: OrganizationSchema["location"];
}

/**
 * Builds a schema.org [`HighSchool`](https://schema.org/HighSchool) node for a secondary school.
 *
 * @remarks
 * It takes every field {@link createOrganizationSchema} does.
 * {@link createEducationalOrganizationSchema} and {@link createCollegeOrUniversitySchema} take the
 * same fields; only `@type` differs.
 *
 * Use it as a person's `alumniOf` or a diploma's `recognizedBy`.
 *
 * @example
 * ```ts
 * const school = createHighSchoolSchema({
 *   name: "Example High School",
 *   location: createPlaceSchema("Cambridge", "GB"),
 * });
 * ```
 *
 * @see {@link createEducationalCredentialSchema} for a diploma it awards
 * @see {@link createPersonSchema}, which takes it as `alumniOf`
 * @see {@link createEducationalOrganizationSchema} for other kinds of school
 *
 * @category Education
 */
export const createHighSchoolSchema = (
  options: Omit<HighSchoolSchema, "@type">,
): HighSchoolSchema => ({ "@type": highSchoolType, ...options });
