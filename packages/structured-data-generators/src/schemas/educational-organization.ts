import type { OrganizationSchema } from "./organization.js";
import type { PlaceSchema } from "./place.js";

const educationalOrganizationType = "EducationalOrganization" as const;
const collegeOrUniversityType = "CollegeOrUniversity" as const;
const highSchoolType = "HighSchool" as const;

/**
 * A schema.org [`EducationalOrganization`](https://schema.org/EducationalOrganization), as built
 * by {@link createEducationalOrganizationSchema}.
 */
// schema.org makes it both an Organization and a Place, like a LocalBusiness, so it extends both.
export interface EducationalOrganizationSchema
  extends Omit<OrganizationSchema, "@type">, Omit<PlaceSchema, "@type"> {
  "@type": typeof educationalOrganizationType;
  /**
   * Canonical identifier for the organization node, such as `"https://example.com/#academy"`. Other
   * nodes can reference the same organization by this `@id`.
   */
  "@id"?: string;
  /** The organization's [name](https://schema.org/name). */
  name: string;
}

/**
 * Builds a generic schema.org
 * [`EducationalOrganization`](https://schema.org/EducationalOrganization) for an academy, a
 * bootcamp or a training provider.
 *
 * Use it for anything that is neither a college or university nor a high school.
 *
 * @remarks
 * A school is both an organization and a place in schema.org, so it takes every field
 * {@link createOrganizationSchema} and {@link createPlaceSchema} do.
 * {@link createCollegeOrUniversitySchema} and {@link createHighSchoolSchema} take the same fields;
 * only `@type` differs. Pick the most specific one.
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
  /** One or more pages that unambiguously identify the institution, such as its Wikidata entry. */
  sameAs?: string | string[];
  /**
   * Where the institution [is](https://schema.org/location), as free text, a {@link PlaceSchema}, a
   * {@link PostalAddressSchema} or a {@link VirtualLocationSchema}.
   */
  location?: OrganizationSchema["location"];
}

/**
 * Builds a schema.org [`CollegeOrUniversity`](https://schema.org/CollegeOrUniversity) node, the
 * most specific type for a higher-education institution.
 *
 * @remarks
 * It takes every field {@link createOrganizationSchema} and {@link createPlaceSchema} do.
 * {@link createEducationalOrganizationSchema} and {@link createHighSchoolSchema} take the same
 * fields; only `@type` differs.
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
  /** One or more pages that unambiguously identify the school, such as its Wikidata entry. */
  sameAs?: string | string[];
  /**
   * Where the school [is](https://schema.org/location), as free text, a {@link PlaceSchema}, a
   * {@link PostalAddressSchema} or a {@link VirtualLocationSchema}.
   */
  location?: OrganizationSchema["location"];
}

/**
 * Builds a schema.org [`HighSchool`](https://schema.org/HighSchool) node for a secondary school.
 *
 * @remarks
 * It takes every field {@link createOrganizationSchema} and {@link createPlaceSchema} do.
 * {@link createEducationalOrganizationSchema} and {@link createCollegeOrUniversitySchema} take the
 * same fields; only `@type` differs.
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
 * @see {@link createEducationalOrganizationSchema} for other kinds of school
 *
 * @category Education
 */
export const createHighSchoolSchema = (
  options: Omit<HighSchoolSchema, "@type">,
): HighSchoolSchema => ({ "@type": highSchoolType, ...options });
