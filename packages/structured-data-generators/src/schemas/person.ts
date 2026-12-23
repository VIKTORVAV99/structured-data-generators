import type { ArticleSchema } from "./article.js";
import type { DefinedTermSchema } from "./defined-term.js";
import type { EducationalCredentialSchema } from "./educational-credential.js";
import type { EmployeeRoleSchema } from "./employee-role.js";
import type { InteractionCounterSchema } from "./interaction-counter.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { ProductSchema } from "./product.js";
import type {
  AnyContactPointSchema,
  AnyOrganizationSchema,
  AnyPlaceSchema,
  StructuredDataSchema,
} from "./structured-data-schema.js";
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
  /**
   * The page the person is the [main entity of](https://schema.org/mainEntityOfPage), such as a
   * {@link ProfilePageSchema}. It takes any creative work, a reference to one, a URL, or an array
   * of them.
   */
  mainEntityOfPage?: WebPageSchema["isPartOf"];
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
  image?: ArticleSchema["image"];
  /**
   * Where the person [lives](https://schema.org/homeLocation), as free text, a {@link PlaceSchema}
   * or a {@link PostalAddressSchema}, or an array of them.
   */
  homeLocation?:
    | string
    | AnyPlaceSchema
    | AnyContactPointSchema
    | NodeRefSchema
    | Array<string | AnyPlaceSchema | AnyContactPointSchema | NodeRefSchema>;
  /** Where the person was born. */
  birthPlace?: AnyPlaceSchema | NodeRefSchema;
  /**
   * One or more [job titles](https://schema.org/jobTitle) the person has, as text or
   * {@link DefinedTermSchema} nodes.
   */
  jobTitle?:
    | string
    | DefinedTermSchema
    | NodeRefSchema
    | Array<string | DefinedTermSchema | NodeRefSchema>;
  /** A short bio. */
  description?: string;
  /** Languages the person knows, as language names or IETF BCP 47 codes. */
  knowsLanguage?: string | string[];
  /**
   * One or more topics the person [knows about](https://schema.org/knowsAbout), as text or URLs.
   * schema.org's range also has any [`Thing`](https://schema.org/Thing), so it takes any node
   * {@link toJsonLd} serializes, such as a {@link DefinedTermSchema}.
   */
  knowsAbout?:
    | string
    | StructuredDataSchema
    | NodeRefSchema
    | Array<string | StructuredDataSchema | NodeRefSchema>;
  /** Employers, as organizations or dated {@link EmployeeRoleSchema} roles. */
  worksFor?:
    | AnyOrganizationSchema
    | EmployeeRoleSchema
    | NodeRefSchema
    | Array<AnyOrganizationSchema | EmployeeRoleSchema | NodeRefSchema>;
  /** Schools or other organizations the person [attended or was part of](https://schema.org/alumniOf). */
  alumniOf?: ProductSchema["manufacturer"];
  /** Degrees, diplomas or certificates the person holds. */
  hasCredential?:
    | EducationalCredentialSchema
    | NodeRefSchema
    | Array<EducationalCredentialSchema | NodeRefSchema>;
  /**
   * One or more pages that unambiguously identify the person, such as social profiles or a Wikidata
   * entry.
   */
  sameAs?: string | string[];
  /**
   * One or more [identifiers](https://schema.org/identifier) for the person, as text or URLs, such
   * as an ORCID iD or the user ID of a profile.
   */
  identifier?: string | string[];
  /**
   * [Interaction counts](https://schema.org/interactionStatistic) for the person, such as their
   * followers, as one or more {@link InteractionCounterSchema} nodes.
   */
  interactionStatistic?:
    | InteractionCounterSchema
    | NodeRefSchema
    | Array<InteractionCounterSchema | NodeRefSchema>;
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
 * {@link EmployeeRoleSchema} roles, `alumniOf` takes schools and other organizations, and
 * `hasCredential` takes {@link EducationalCredentialSchema} nodes.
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
