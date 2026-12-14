const postalAddressType = "PostalAddress" as const;
const placeType = "Place" as const;
const countryType = "Country" as const;
const organizationType = "Organization" as const;
const employeeRoleType = "EmployeeRole" as const;
const educationalOrganizationType = "EducationalOrganization" as const;
const collegeOrUniversityType = "CollegeOrUniversity" as const;
const highSchoolType = "HighSchool" as const;
const educationalCredentialType = "EducationalOccupationalCredential" as const;
const webPageType = "WebPage" as const;
const softwareSourceCodeType = "SoftwareSourceCode" as const;
const personType = "Person" as const;
const blogPostingType = "BlogPosting" as const;
const profilePageType = "ProfilePage" as const;
const listItemType = "ListItem" as const;
const itemListType = "ItemList" as const;
const breadcrumbListType = "BreadcrumbList" as const;
const definedTermType = "DefinedTerm" as const;
const collectionPageType = "CollectionPage" as const;
const webSiteType = "WebSite" as const;

/**
 * A schema.org [`PostalAddress`](https://schema.org/PostalAddress), the address of a
 * {@link PlaceSchema}.
 */
export interface PostalAddressSchema {
  "@type": typeof postalAddressType;
  /** The town or city, such as `"Malmö"`. */
  addressLocality?: string;
  /** The country, preferably as a two-letter ISO 3166-1 alpha-2 code such as `"SE"`. */
  addressCountry?: string;
}

/** A schema.org [`Place`](https://schema.org/Place), as built by {@link createPlaceSchema}. */
export interface PlaceSchema {
  "@type": typeof placeType;
  /** The place's postal address. */
  address: PostalAddressSchema;
}

/**
 * Builds a schema.org [`Place`](https://schema.org/Place) with a
 * [`PostalAddress`](https://schema.org/PostalAddress) from a locality and a country code.
 *
 * The arguments are positional, because a locality and a country are all a postal-address place
 * usually needs.
 *
 * @param addressLocality - The town or city, emitted as the address's
 * [`addressLocality`](https://schema.org/addressLocality).
 * @param addressCountry - The country, emitted as the address's
 * [`addressCountry`](https://schema.org/addressCountry). schema.org recommends a two-letter
 * ISO 3166-1 alpha-2 code, such as `"SE"`.
 *
 * @remarks
 * Use it for an organization's `location`, an educational organization's `location`, and a
 * person's `homeLocation` or `birthPlace`.
 *
 * @example
 * ```ts
 * const place = createPlaceSchema("Malmö", "SE");
 * ```
 *
 * @see {@link createCountrySchema} when only the country is known
 * @see {@link createOrganizationSchema}, which takes a place as `location`
 * @see {@link createPersonSchema}, which takes a place as `homeLocation` or `birthPlace`
 *
 * @category Organization
 */
export const createPlaceSchema = (
  addressLocality: string,
  addressCountry: string,
): PlaceSchema => ({
  "@type": placeType,
  address: { "@type": postalAddressType, addressLocality, addressCountry },
});

/**
 * A schema.org [`Country`](https://schema.org/Country), as built by {@link createCountrySchema}.
 */
export interface CountrySchema {
  "@type": typeof countryType;
  /** The country's name, such as `"Sweden"`. */
  name: string;
}

/**
 * Builds a schema.org [`Country`](https://schema.org/Country) node from its name, for fields such
 * as a person's `birthPlace`.
 *
 * @param name - The country's name, emitted as [`name`](https://schema.org/name).
 *
 * @remarks
 * Use it where a country is the right granularity. When you know the locality too, use
 * {@link createPlaceSchema} instead.
 *
 * @example
 * ```ts
 * const country = createCountrySchema("Sweden");
 * ```
 *
 * @see {@link createPlaceSchema} for a place with a locality
 * @see {@link createPersonSchema}, which takes a country as `birthPlace`
 *
 * @category Organization
 */
export const createCountrySchema = (name: string): CountrySchema => ({
  "@type": countryType,
  name,
});

/**
 * A schema.org [`Organization`](https://schema.org/Organization), as built by
 * {@link createOrganizationSchema}.
 */
export interface OrganizationSchema {
  "@type": typeof organizationType;
  /** The organization's name. */
  name: string;
  /** The organization's website. */
  url?: string;
  /** What the organization does. */
  description?: string;
  /** Where the organization is based, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
  /** Pages that unambiguously identify the organization, such as its Wikidata entry. */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`Organization`](https://schema.org/Organization) node for an employer, a
 * publisher or a company.
 *
 * @remarks
 * `location` takes a plain string or a {@link PlaceSchema}; prefer the structured form.
 *
 * `sameAs` with a Wikidata entry is the strongest disambiguation signal you can send.
 *
 * @example
 * ```ts
 * const org = createOrganizationSchema({
 *   name: "Electricity Maps",
 *   url: "https://www.electricitymaps.com",
 *   description: "Electricity grid data platform",
 *   location: createPlaceSchema("Copenhagen", "DK"),
 *   sameAs: [
 *     "https://www.wikidata.org/wiki/Q109023297",
 *     "https://www.linkedin.com/company/electricitymaps/",
 *   ],
 * });
 * ```
 *
 * @see {@link createEmployeeRoleSchema} for a dated role at the organization
 * @see {@link createPlaceSchema} for the organization's location
 * @see {@link createArticleSchema}, which takes an organization as `publisher`
 *
 * @category Organization
 */
export const createOrganizationSchema = (
  options: Omit<OrganizationSchema, "@type">,
): OrganizationSchema => ({ "@type": organizationType, ...options });

/**
 * A schema.org [`EmployeeRole`](https://schema.org/EmployeeRole), as built by
 * {@link createEmployeeRoleSchema}.
 */
export interface EmployeeRoleSchema {
  "@type": typeof employeeRoleType;
  /** The job title in this role, such as `"Software Engineer"`. */
  roleName?: string;
  /** When the role started, as an ISO 8601 date such as `"2025-07"`. */
  startDate?: string;
  /** When the role ended, as an ISO 8601 date. Leave it out for a current role. */
  endDate?: string;
  /** The employer. */
  worksFor?: OrganizationSchema;
}

/**
 * Builds a schema.org [`EmployeeRole`](https://schema.org/EmployeeRole), a dated role that wraps
 * the employer so a person's work history carries start and end dates.
 *
 * @remarks
 * Omit `endDate` for a current role.
 *
 * Put the role in a person's `worksFor`; the role's own `worksFor` holds the organization. This is
 * schema.org's [`Role`](https://schema.org/Role) pattern, where a role repeats the property it
 * qualifies.
 *
 * @example
 * ```ts
 * const role = createEmployeeRoleSchema({
 *   roleName: "Software Engineer",
 *   startDate: "2025-07",
 *   worksFor: createOrganizationSchema({ name: "Electricity Maps" }),
 * });
 * ```
 *
 * @see {@link createPersonSchema}, whose `worksFor` takes the role
 * @see {@link createOrganizationSchema} for the employer
 *
 * @category Person
 */
export const createEmployeeRoleSchema = (
  options: Omit<EmployeeRoleSchema, "@type">,
): EmployeeRoleSchema => ({ "@type": employeeRoleType, ...options });

/**
 * A schema.org [`EducationalOrganization`](https://schema.org/EducationalOrganization), as built
 * by {@link createEducationalOrganizationSchema}.
 */
export interface EducationalOrganizationSchema {
  "@type": typeof educationalOrganizationType;
  /** The organization's name. */
  name: string;
  /** The organization's website. */
  url?: string;
  /** Pages that unambiguously identify the organization, such as its Wikidata entry. */
  sameAs?: string[];
  /** Where the organization is, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
}

/**
 * Builds a generic schema.org
 * [`EducationalOrganization`](https://schema.org/EducationalOrganization) for an academy, a
 * bootcamp or a training provider.
 *
 * Use it for anything that is neither a college or university nor a high school.
 *
 * @remarks
 * It has the same fields as {@link createCollegeOrUniversitySchema} and
 * {@link createHighSchoolSchema}; only `@type` differs. Pick the most specific one.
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
export interface CollegeOrUniversitySchema {
  "@type": typeof collegeOrUniversityType;
  /** The institution's name. */
  name: string;
  /** The institution's website. */
  url?: string;
  /** Pages that unambiguously identify the institution, such as its Wikidata entry. */
  sameAs?: string[];
  /** Where the institution is, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
}

/**
 * Builds a schema.org [`CollegeOrUniversity`](https://schema.org/CollegeOrUniversity) node, the
 * most specific type for a higher-education institution.
 *
 * @remarks
 * It has the same fields as {@link createEducationalOrganizationSchema} and
 * {@link createHighSchoolSchema}; only `@type` differs.
 *
 * Use it as a person's `alumniOf` or a credential's `recognizedBy`.
 *
 * @example
 * ```ts
 * const university = createCollegeOrUniversitySchema({
 *   name: "Halmstad University",
 *   url: "https://www.hh.se",
 *   location: createPlaceSchema("Halmstad", "SE"),
 *   sameAs: ["https://www.wikidata.org/wiki/Q502842"],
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
export interface HighSchoolSchema {
  "@type": typeof highSchoolType;
  /** The school's name. */
  name: string;
  /** The school's website. */
  url?: string;
  /** Pages that unambiguously identify the school, such as its Wikidata entry. */
  sameAs?: string[];
  /** Where the school is, as free text or a {@link PlaceSchema}. */
  location?: string | PlaceSchema;
}

/**
 * Builds a schema.org [`HighSchool`](https://schema.org/HighSchool) node for a secondary school.
 *
 * @remarks
 * It has the same fields as {@link createEducationalOrganizationSchema} and
 * {@link createCollegeOrUniversitySchema}; only `@type` differs.
 *
 * Use it as a person's `alumniOf` or a diploma's `recognizedBy`.
 *
 * @example
 * ```ts
 * const school = createHighSchoolSchema({
 *   name: "Haganässkolan",
 *   location: createPlaceSchema("Älmhult", "SE"),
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

/**
 * A schema.org
 * [`EducationalOccupationalCredential`](https://schema.org/EducationalOccupationalCredential), as
 * built by {@link createEducationalCredentialSchema}.
 */
export interface EducationalCredentialSchema {
  "@type": typeof educationalCredentialType;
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
 *   name: "Bachelor of Science in Digital Design and Innovation",
 *   credentialCategory: createDefinedTermSchema({ name: "Degree", termCode: "BSc" }),
 *   educationalLevel: "Bachelor",
 *   datePublished: "2025-06",
 *   recognizedBy: createCollegeOrUniversitySchema({
 *     name: "Halmstad University",
 *     url: "https://www.hh.se",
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

/**
 * A bare `@id` reference to a node declared elsewhere in the graph, as built by
 * {@link createNodeRef}.
 */
export interface NodeRefSchema {
  /** The referenced node's `@id`. */
  "@id": string;
}

/**
 * Builds a bare `{ "@id": ... }` reference to a node declared elsewhere in a JSON-LD graph.
 *
 * References are the glue of multi-node graphs. JSON-LD consumers merge nodes that share an `@id`,
 * so a reference stands in for the full node.
 *
 * @param id - The referenced node's
 * [`@id`](https://www.w3.org/TR/json-ld11/#node-identifiers).
 *
 * @remarks
 * Fields that take a reference: `isPartOf` on {@link WebPageSchema}, {@link ProfilePageSchema},
 * {@link ArticleSchema} and {@link CollectionPageSchema}, and a {@link PersonSchema}'s
 * `mainEntityOfPage`.
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/about",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 * });
 * ```
 *
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for
 * declaring each node once and referencing it
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * one person node referenced from every page
 * @see {@link createWebSiteSchema}, the usual target of `isPartOf`
 *
 * @category Site & navigation
 */
export const createNodeRef = (id: string): NodeRefSchema => ({ "@id": id });

/**
 * A schema.org [`WebPage`](https://schema.org/WebPage), as built by {@link createWebPageSchema}.
 */
export interface WebPageSchema {
  "@type": typeof webPageType;
  /** The page's node identifier, usually its canonical URL. */
  "@id": string;
  /** The page's canonical URL. */
  url?: string;
  /** A reference to the site the page belongs to. */
  isPartOf?: NodeRefSchema;
}

/**
 * Builds a schema.org [`WebPage`](https://schema.org/WebPage) node for a single page, with a
 * required `@id`.
 *
 * It is mostly useful as an article's `mainEntityOfPage`, or as the page node that sits next to
 * the page's breadcrumbs.
 *
 * @remarks
 * Point `isPartOf` at the site node's `@id` with {@link createNodeRef} instead of repeating the
 * site.
 *
 * @example
 * ```ts
 * const page = createWebPageSchema({
 *   "@id": "https://example.com/contact",
 *   url: "https://example.com/contact",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 * });
 * ```
 *
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see {@link createArticleSchema}, which takes a page as `mainEntityOfPage`
 * @see {@link createBreadcrumbListSchema} for the trail to the page
 *
 * @category Site & navigation
 */
export const createWebPageSchema = (options: Omit<WebPageSchema, "@type">): WebPageSchema => ({
  "@type": webPageType,
  ...options,
});

/**
 * A schema.org [`SoftwareSourceCode`](https://schema.org/SoftwareSourceCode), as built by
 * {@link createSoftwareSourceCodeSchema}.
 */
export interface SoftwareSourceCodeSchema {
  "@type": typeof softwareSourceCodeType;
  /**
   * Canonical identifier for the project node, such as `"https://example.com/#software"`. Other
   * nodes and other sites can reference the same project by this `@id`.
   */
  "@id"?: string;
  /** The project's name. */
  name: string;
  /** The project's official homepage. */
  url?: string;
  /** What the project does. */
  description?: string;
  /** The URL of the source repository. */
  codeRepository?: string;
  /** The language or languages the project is written in, such as `["TypeScript", "Svelte"]`. */
  programmingLanguage?: string | string[];
  /** Who wrote the project. */
  author?: PersonSchema;
  /** The URL of the license, such as the repository's LICENSE file. */
  license?: string;
  /** When the project was created, as an ISO 8601 date. */
  dateCreated?: string;
  /** When the project last changed, as an ISO 8601 date. */
  dateModified?: string;
  /**
   * Reference pages that unambiguously identify the project, such as its npm package page or
   * GitHub repository. The official homepage belongs in `url`.
   */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`SoftwareSourceCode`](https://schema.org/SoftwareSourceCode) node for a
 * code project, with its repository, license and author.
 *
 * It fits project pages and portfolio sites.
 *
 * @remarks
 * `url` is the project's official homepage, `codeRepository` is where the source lives, and
 * `sameAs` lists other pages that identify the project, such as its npm page.
 *
 * Give the node an `@id` when other pages or sites should point at the same project.
 *
 * @example
 * ```ts
 * const repo = createSoftwareSourceCodeSchema({
 *   "@id": "https://structured-data-generators.com/#software",
 *   name: "structured-data-generators",
 *   url: "https://structured-data-generators.com",
 *   description: "Typed schema.org factories and safe JSON-LD serialization",
 *   codeRepository: "https://github.com/VIKTORVAV99/structured-data-generators",
 *   programmingLanguage: "TypeScript", // or an array
 *   license: "https://github.com/VIKTORVAV99/structured-data-generators/blob/main/LICENSE",
 *   author: createPersonSchema({
 *     "@id": "https://viktor.andersson.tech/#person",
 *     name: "Viktor Andersson",
 *     url: "https://viktor.andersson.tech",
 *   }),
 *   sameAs: [
 *     "https://www.npmjs.com/package/structured-data-generators",
 *     "https://github.com/VIKTORVAV99/structured-data-generators",
 *   ],
 * });
 * ```
 *
 * @see {@link createPersonSchema} for the author
 * @see {@link createWebSiteSchema} for the project's site
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for
 * shipping it alongside the site's other nodes
 *
 * @category Creative work
 */
export const createSoftwareSourceCodeSchema = (
  options: Omit<SoftwareSourceCodeSchema, "@type">,
): SoftwareSourceCodeSchema => ({ "@type": softwareSourceCodeType, ...options });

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
  /** The person's first name. */
  givenName?: string;
  /** The person's last name. */
  familyName?: string;
  /** The person's own website or profile page. */
  url?: string;
  /** One or more image URLs of the person. */
  image?: string | string[];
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
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * one person node referenced from every page
 *
 * @category Person
 */
export const createPersonSchema = (options: Omit<PersonSchema, "@type">): PersonSchema => ({
  "@type": personType,
  ...options,
});

/**
 * A schema.org [`Article`](https://schema.org/Article),
 * [`BlogPosting`](https://schema.org/BlogPosting) or
 * [`NewsArticle`](https://schema.org/NewsArticle), as built by {@link createArticleSchema}.
 */
export interface ArticleSchema {
  /** The article type. {@link createArticleSchema} defaults it to `"BlogPosting"`. */
  "@type": "Article" | "BlogPosting" | "NewsArticle";
  /** The article's title. */
  headline: string;
  /** A one-sentence summary. */
  description?: string;
  /** The article's language as an IETF BCP 47 tag, such as `"en"`. */
  inLanguage?: string;
  /** One or more image URLs for the article. */
  image?: string | string[];
  /**
   * When the article was first published, as an ISO 8601 date-time such as
   * `"2026-03-15T21:07:31+01:00"`.
   */
  datePublished: string;
  /** When the article last changed, as an ISO 8601 date-time. */
  dateModified?: string;
  /** Who wrote the article. */
  author?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /** Who publishes the article. */
  publisher?: OrganizationSchema | PersonSchema;
  /** The page the article is the main content of, as a {@link WebPageSchema} or its URL. */
  mainEntityOfPage?: WebPageSchema | string;
  /** A reference to the site or blog the article belongs to. */
  isPartOf?: NodeRefSchema;
  /** The number of words in the article body. */
  wordCount?: number;
  /** The estimated reading time as an ISO 8601 duration, such as `"PT7M"`. */
  timeRequired?: string;
  /** Tags or keywords for the article. */
  keywords?: string | string[];
  /** The article's full text. */
  articleBody?: string;
  /** The article's canonical URL. */
  url?: string;
}

/**
 * Builds a schema.org [`BlogPosting`](https://schema.org/BlogPosting),
 * [`Article`](https://schema.org/Article) or [`NewsArticle`](https://schema.org/NewsArticle) node
 * for a post or an article.
 *
 * `@type` defaults to `BlogPosting`. Pass it to pick another article type.
 *
 * @remarks
 * Pick the type with `@type`:
 *
 * ```ts
 * createArticleSchema({ "@type": "NewsArticle", headline: "...", datePublished: "..." });
 * ```
 *
 * Dates are ISO 8601 strings, and the factory does no date math. `timeRequired` is an ISO 8601
 * duration, such as `PT9M`.
 *
 * For `author` and `publisher` you can pass a full node, or a slim person with just `@id`, `name`
 * and `url` when the full node lives on another page.
 *
 * @example
 * ```ts
 * const post = createArticleSchema({
 *   inLanguage: "en",
 *   headline: "Post title",
 *   description: "One-sentence summary",
 *   datePublished: "2026-07-20T00:00:00.000Z",
 *   dateModified: "2026-07-22T00:00:00.000Z",
 *   author: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 *   url: "https://example.com/blog/post-title",
 *   mainEntityOfPage: createWebPageSchema({ "@id": "https://example.com/blog/post-title" }),
 *   isPartOf: createNodeRef("https://example.com/#website"),
 *   keywords: ["typescript", "seo"],
 *   wordCount: 1713,
 *   timeRequired: "PT9M", // ISO 8601 duration
 * });
 * ```
 *
 * @see {@link createPersonSchema} for the author
 * @see {@link createWebPageSchema} for the page the article is the main entity of
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * referencing one author node from every post
 *
 * @category Creative work
 */
export const createArticleSchema = (
  options: Omit<ArticleSchema, "@type"> & { "@type"?: "Article" | "BlogPosting" | "NewsArticle" },
): ArticleSchema => ({
  "@type": options["@type"] || blogPostingType,
  ...options,
});

/**
 * A schema.org [`ProfilePage`](https://schema.org/ProfilePage), as built by
 * {@link createProfilePageSchema}.
 */
export interface ProfilePageSchema {
  "@type": typeof profilePageType;
  /** The page's node identifier, usually its canonical URL. */
  "@id"?: string;
  /** The page's canonical URL. */
  url?: string;
  /** A reference to the site the page belongs to. */
  isPartOf?: NodeRefSchema;
  /** When the page was created, as an ISO 8601 date-time. */
  dateCreated?: string;
  /** When the page last changed, as an ISO 8601 date-time. */
  dateModified?: string;
  /** The person the page is about. */
  mainEntity: PersonSchema;
}

/**
 * Builds a schema.org [`ProfilePage`](https://schema.org/ProfilePage) for an about or profile page
 * whose `mainEntity` is a person.
 *
 * @remarks
 * Google's profile page rich result reads this shape.
 *
 * Put the full person here and reference it by `@id` from every other page.
 *
 * @example
 * ```ts
 * const profile = createProfilePageSchema({
 *   "@id": "https://example.com/about",
 *   url: "https://example.com/about",
 *   isPartOf: createNodeRef("https://example.com/#website"),
 *   dateCreated: "2026-03-20T00:00:00.000Z",
 *   dateModified: "2026-07-29T00:00:00.000Z",
 *   mainEntity: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 * });
 * ```
 *
 * @see {@link createPersonSchema} for the page's main entity
 * @see {@link createWebSiteSchema} for the site the page belongs to
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * how the profile page anchors the person node
 *
 * @category Person
 */
export const createProfilePageSchema = (
  options: Omit<ProfilePageSchema, "@type">,
): ProfilePageSchema => ({ "@type": profilePageType, ...options });

/**
 * A schema.org [`ListItem`](https://schema.org/ListItem), one entry of an {@link ItemListSchema} or
 * a {@link BreadcrumbListSchema}.
 */
export interface ListItemSchema {
  "@type": typeof listItemType;
  /** The item's position in the list, counting from 1. */
  position: number;
  /** The item's display name. */
  name?: string;
  /** The item's URL. */
  url?: string;
  /** The URL of the thing the item stands for. */
  item?: string;
}

/**
 * A schema.org [`ItemList`](https://schema.org/ItemList), as built by {@link createItemListSchema}.
 */
export interface ItemListSchema {
  "@type": typeof itemListType;
  /** How many items the list has. */
  numberOfItems?: number;
  /** The list's items, in order. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "item">[];
}

/**
 * A schema.org [`BreadcrumbList`](https://schema.org/BreadcrumbList), as built by
 * {@link createBreadcrumbListSchema}.
 */
export interface BreadcrumbListSchema {
  "@type": typeof breadcrumbListType;
  /** The crumbs, in order from the site root to the current page. */
  itemListElement: Pick<ListItemSchema, "@type" | "position" | "name" | "item">[];
}

/**
 * Builds a schema.org [`BreadcrumbList`](https://schema.org/BreadcrumbList) from name and URL
 * pairs, with positions numbered for you.
 *
 * Each entry becomes a [`ListItem`](https://schema.org/ListItem). Positions count from 1, and each
 * `url` becomes the item's `item`.
 *
 * @param items - The trail in order, from the site root to the current page.
 *
 * @remarks
 * An entry without `url` gets no `item` key at all. Leave `url` off the last crumb, because the
 * current page shouldn't link to itself.
 *
 * @example
 * ```ts
 * const crumbs = createBreadcrumbListSchema([
 *   { name: "Home", url: "https://example.com" },
 *   { name: "Blog", url: "https://example.com/blog" },
 *   { name: "Current post" },
 * ]);
 * ```
 *
 * @see [Breadcrumbs](https://structured-data-generators.com/docs/recipes/breadcrumbs) for deriving
 * the trail from your routing
 * @see {@link createWebPageSchema} for the page the trail leads to
 * @see {@link createItemListSchema}, the other list-shaped factory
 *
 * @category Site & navigation
 */
export const createBreadcrumbListSchema = (
  items: { name: string; url?: string }[],
): BreadcrumbListSchema => ({
  "@type": breadcrumbListType,
  itemListElement: items.map((entry, i) => ({
    "@type": listItemType,
    position: i + 1,
    name: entry.name,
    ...(entry.url && { item: entry.url }),
  })),
});

/**
 * Builds a schema.org [`ItemList`](https://schema.org/ItemList) from item URLs, with positions and
 * `numberOfItems` filled in.
 *
 * Each URL becomes a [`ListItem`](https://schema.org/ListItem)'s `item`, in the order given.
 * Positions count from 1.
 *
 * @param urls - The URLs of the items, in the order the page lists them.
 *
 * @remarks
 * Pass the URLs the page actually lists. On a paginated listing, that is the current page's items.
 *
 * @example
 * ```ts
 * const list = createItemListSchema([
 *   "https://example.com/blog/a",
 *   "https://example.com/blog/b",
 * ]);
 * ```
 *
 * @see {@link createCollectionPageSchema} for a listing page whose `mainEntity` is the list
 * @see {@link createBreadcrumbListSchema}, the other list-shaped factory
 *
 * @category Site & navigation
 */
export const createItemListSchema = (urls: string[]): ItemListSchema => ({
  "@type": itemListType,
  numberOfItems: urls.length,
  itemListElement: urls.map((url, i) => ({
    "@type": listItemType,
    position: i + 1,
    item: url,
  })),
});

/**
 * A schema.org [`DefinedTerm`](https://schema.org/DefinedTerm), as built by
 * {@link createDefinedTermSchema}.
 */
export interface DefinedTermSchema {
  "@type": typeof definedTermType;
  /** The term, such as `"Degree"` or `"TypeScript"`. */
  name: string;
  /** A short code for the term, such as `"BSc"` or `"ts"`. */
  termCode?: string;
}

/**
 * Builds a schema.org [`DefinedTerm`](https://schema.org/DefinedTerm), a named term with an
 * optional code.
 *
 * @remarks
 * Use it for a credential's `credentialCategory` and a {@link CollectionPageSchema}'s `about`,
 * such as a tag page's tag.
 *
 * @example
 * ```ts
 * const term = createDefinedTermSchema({ name: "TypeScript", termCode: "ts" });
 * ```
 *
 * @see {@link createEducationalCredentialSchema}, which takes a term as `credentialCategory`
 * @see {@link createCollectionPageSchema}, which takes a term as `about`
 *
 * @category Education
 */
export const createDefinedTermSchema = (
  options: Omit<DefinedTermSchema, "@type">,
): DefinedTermSchema => ({ "@type": definedTermType, ...options });

/**
 * A minimal schema.org [`CollectionPage`](https://schema.org/CollectionPage) reference, as built by
 * {@link createCollectionPageRefSchema}.
 */
export interface CollectionPageRefSchema {
  "@type": typeof collectionPageType;
  /** The listing's URL. */
  url: string;
}

/**
 * Builds a minimal schema.org [`CollectionPage`](https://schema.org/CollectionPage) reference, a
 * type and a URL, for pointing a listing at its parent listing.
 *
 * Put it in a {@link CollectionPageSchema}'s `isPartOf`.
 *
 * @param url - The parent listing's URL, emitted as [`url`](https://schema.org/url).
 *
 * @remarks
 * Unlike {@link createNodeRef}, the reference carries a type and a URL instead of an `@id`, so it
 * works when the parent listing has no `@id`.
 *
 * @example
 * ```ts
 * const tagPage = createCollectionPageSchema({
 *   name: "#typescript",
 *   url: "https://example.com/blog/tag/typescript",
 *   mainEntity: createItemListSchema(["https://example.com/blog/first-post"]),
 *   isPartOf: [
 *     createCollectionPageRefSchema("https://example.com/blog"),
 *     createNodeRef("https://example.com/#website"),
 *   ],
 * });
 * ```
 *
 * @see {@link createCollectionPageSchema} for the listing that points at its parent
 * @see {@link createNodeRef} for referencing a node by `@id` instead
 *
 * @category Site & navigation
 */
export const createCollectionPageRefSchema = (url: string): CollectionPageRefSchema => ({
  "@type": collectionPageType,
  url,
});

/**
 * A schema.org [`CollectionPage`](https://schema.org/CollectionPage), as built by
 * {@link createCollectionPageSchema}.
 */
export interface CollectionPageSchema {
  "@type": typeof collectionPageType;
  /** The listing's title. */
  name: string;
  /** What the listing shows. */
  description?: string;
  /** The page's language as an IETF BCP 47 tag, such as `"en"`. */
  inLanguage?: string;
  /** The listing's canonical URL. */
  url: string;
  /** The items the page lists. */
  mainEntity: ItemListSchema;
  /** The site or the parent listing the page belongs to, as references. */
  isPartOf?:
    | CollectionPageRefSchema
    | NodeRefSchema
    | Array<CollectionPageRefSchema | NodeRefSchema>;
  /** What the listing is about, such as a tag page's tag. */
  about?: DefinedTermSchema;
}

/**
 * Builds a schema.org [`CollectionPage`](https://schema.org/CollectionPage) node for a listing
 * page, such as a blog index or a tag page.
 *
 * Its `mainEntity` is an {@link ItemListSchema} of what the page lists.
 *
 * @remarks
 * `isPartOf` also takes a {@link CollectionPageRefSchema}, or an array mixing both kinds of
 * reference, for a paginated or filtered listing that belongs to a parent listing.
 *
 * A tag page can set `about` to a {@link DefinedTermSchema} for its tag.
 *
 * @example
 * ```ts
 * const listing = createCollectionPageSchema({
 *   inLanguage: "en",
 *   name: "Blog",
 *   description: "All posts",
 *   url: "https://example.com/blog",
 *   mainEntity: createItemListSchema([
 *     "https://example.com/blog/first-post",
 *     "https://example.com/blog/second-post",
 *   ]),
 *   isPartOf: createNodeRef("https://example.com/#website"),
 * });
 * ```
 *
 * @see {@link createItemListSchema} for the list of items on the page
 * @see {@link createCollectionPageRefSchema} for pointing at a parent listing
 * @see {@link createDefinedTermSchema} for the subject of a tag page
 *
 * @category Site & navigation
 */
export const createCollectionPageSchema = (
  options: Omit<CollectionPageSchema, "@type">,
): CollectionPageSchema => ({ "@type": collectionPageType, ...options });

/**
 * A schema.org [`WebSite`](https://schema.org/WebSite), as built by {@link createWebSiteSchema}.
 */
export interface WebSiteSchema {
  "@type": typeof webSiteType;
  /** The site's node identifier, such as `"https://example.com/#website"`. */
  "@id"?: string;
  /** The site's name. */
  name: string;
  /** The site's home page URL. */
  url: string;
  /** What the site is about. */
  description?: string;
  /** The site's language as an IETF BCP 47 tag, such as `"en"` or `"sv-SE"`. */
  inLanguage?: string;
  /** Who made the site. */
  author?: PersonSchema | OrganizationSchema;
  /** Who publishes the site. */
  publisher?: PersonSchema | OrganizationSchema;
}

/**
 * Builds a schema.org [`WebSite`](https://schema.org/WebSite) node, the site-level entity that
 * other pages reference by `@id`.
 *
 * Declare it once, usually on the home page, with an `@id` that every other page points at
 * through `isPartOf`.
 *
 * @remarks
 * `inLanguage` takes an IETF BCP 47 language tag, such as `en` or `sv-SE`.
 *
 * `author` and `publisher` take a full node, or a slim one with just `@id`, `name` and `url` when
 * the full node lives on another page.
 *
 * @example
 * ```ts
 * const website = createWebSiteSchema({
 *   "@id": "https://example.com/#website",
 *   name: "Example",
 *   url: "https://example.com",
 *   inLanguage: "en",
 *   description: "What the site is about",
 *   author: createPersonSchema({ "@id": "https://example.com/#person", name: "Ada Lovelace" }),
 * });
 * ```
 *
 * @see {@link createWebPageSchema} for a page that is part of the site
 * @see {@link createNodeRef} for pointing at the site from other nodes
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for shipping
 * the site node alongside the page's own nodes
 *
 * @category Site & navigation
 */
export const createWebSiteSchema = (options: Omit<WebSiteSchema, "@type">): WebSiteSchema => ({
  "@type": webSiteType,
  ...options,
});

/** Any node {@link toJsonLd} serializes, on its own or as part of a graph. */
export type StructuredDataSchema =
  | PersonSchema
  | OrganizationSchema
  | EducationalOrganizationSchema
  | CollegeOrUniversitySchema
  | HighSchoolSchema
  | EmployeeRoleSchema
  | EducationalCredentialSchema
  | WebPageSchema
  | SoftwareSourceCodeSchema
  | ArticleSchema
  | ProfilePageSchema
  | WebSiteSchema
  | CollectionPageSchema
  | BreadcrumbListSchema
  | DefinedTermSchema;
