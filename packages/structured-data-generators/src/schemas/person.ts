import type { CountrySchema } from "./country.js";
import type { EducationalCredentialSchema } from "./educational-credential.js";
import type {
  EducationalOrganizationSchema,
  CollegeOrUniversitySchema,
  HighSchoolSchema,
} from "./educational-organization.js";
import type { EmployeeRoleSchema } from "./employee-role.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { InteractionCounterSchema } from "./interaction-counter.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { OrganizationSchema } from "./organization.js";
import type { PlaceSchema } from "./place.js";
import type { WebPageSchema } from "./web-page.js";

const personType = "Person" as const;

/** A schema.org [`Person`](https://schema.org/Person), as built by {@link createPersonSchema}. */
export interface PersonSchema {
  "@type": typeof personType;
  /**
   * Canonical identifier for the person node, such as `"https://example.com/#person"`. Other nodes
   * can reference the same person by this `@id` instead of repeating the data.
   */
  "@id"?: string;
  /** The page the person is the main subject of, such as a profile page, or a reference to it. */
  mainEntityOfPage?: WebPageSchema | NodeRefSchema;
  /** The person's full name. */
  name: string;
  /**
   * [Other names](https://schema.org/alternateName) the person goes by, such as a username or a
   * maiden name.
   */
  alternateName?: string | string[];
  /** The person's first name. */
  givenName?: string;
  /** The person's last name. */
  familyName?: string;
  /** The person's own website or profile page. */
  url?: string;
  /**
   * One or more [images](https://schema.org/image) of the person, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?: string | ImageObjectSchema | Array<string | ImageObjectSchema>;
  /** Where the person lives, as free text or a {@link PlaceSchema}. */
  homeLocation?: string | PlaceSchema;
  /** Where the person was born. */
  birthPlace?: PlaceSchema | CountrySchema;
  /** The person's job title. */
  jobTitle?: string;
  /** A short bio. */
  description?: string;
  /** Languages the person knows, as language names or IETF BCP 47 codes. */
  knowsLanguage?: string | string[];
  /** Topics the person knows about. */
  knowsAbout?: string | string[];
  /** Employers, as organizations or dated {@link EmployeeRoleSchema} roles. */
  worksFor?:
    | OrganizationSchema
    | EmployeeRoleSchema
    | Array<OrganizationSchema | EmployeeRoleSchema>;
  /** Schools the person attended. */
  alumniOf?:
    | EducationalOrganizationSchema
    | CollegeOrUniversitySchema
    | HighSchoolSchema
    | Array<EducationalOrganizationSchema | CollegeOrUniversitySchema | HighSchoolSchema>;
  /** Degrees, diplomas or certificates the person holds. */
  hasCredential?: EducationalCredentialSchema | EducationalCredentialSchema[];
  /** Pages that unambiguously identify the person, such as social profiles or a Wikidata entry. */
  sameAs?: string[];
  /**
   * One or more [identifiers](https://schema.org/identifier) for the person, as text or URLs, such
   * as an ORCID iD or the user ID of a profile.
   */
  identifier?: string | string[];
  /**
   * [Interaction counts](https://schema.org/interactionStatistic) for the person, such as their
   * followers, as one or more {@link InteractionCounterSchema} nodes.
   */
  interactionStatistic?: InteractionCounterSchema | InteractionCounterSchema[];
}

/**
 * Builds a schema.org [`Person`](https://schema.org/Person) node with typed fields for identity,
 * location, work history and education.
 *
 * It is the richest node in the package. Everything except `name` is optional, so start slim and
 * grow it.
 *
 * @remarks
 * `sameAs` is how you tie the node to the rest of the web: social profiles, Wikipedia or Wikidata,
 * anywhere that is unambiguously the same person.
 *
 * Employment and education hang off the person. `worksFor` takes organizations or dated
 * {@link EmployeeRoleSchema} roles, `alumniOf` takes educational organizations, and
 * `hasCredential` takes {@link EducationalCredentialSchema} nodes.
 *
 * `image` takes URLs or {@link ImageObjectSchema} nodes, and `interactionStatistic` takes
 * {@link InteractionCounterSchema} nodes, such as a follower count on a profile page.
 *
 * Give the node an `@id` so other nodes can reference it instead of repeating it.
 *
 * @example
 * ```ts
 * const person = createPersonSchema({
 *   "@id": "https://example.com/#person",
 *   name: "Ada Lovelace",
 *   givenName: "Ada",
 *   familyName: "Lovelace",
 *   url: "https://example.com",
 *   image: "https://example.com/portrait.jpg",
 *   jobTitle: "Mathematician",
 *   description: "Wrote the first published algorithm.",
 *   homeLocation: createPlaceSchema("London", "GB"),
 *   birthPlace: createCountrySchema("England"),
 *   knowsLanguage: ["English", "French"],
 *   knowsAbout: ["Mathematics", "Analytical Engine"],
 *   sameAs: ["https://en.wikipedia.org/wiki/Ada_Lovelace"],
 * });
 * ```
 *
 * @see {@link createProfilePageSchema} for an about page whose main entity is the person
 * @see {@link createEmployeeRoleSchema} for dated work history
 * @see {@link createImageObjectSchema} and {@link createInteractionCounterSchema} for images and
 * interaction counts
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * one person node referenced from every page
 *
 * @category Person
 */
export const createPersonSchema = (options: Omit<PersonSchema, "@type">): PersonSchema => ({
  "@type": personType,
  ...options,
});
