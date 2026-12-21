// Compile-time assertions, checked by `tsc --noEmit` and never executed
// (the filename does not match the node --test glob).
import {
  createArticleSchema,
  createBreadcrumbListSchema,
  createCollectionPageRefSchema,
  createCollectionPageSchema,
  createCollegeOrUniversitySchema,
  createCountrySchema,
  createDefinedTermSchema,
  createEducationalCredentialSchema,
  createEducationalOrganizationSchema,
  createEmployeeRoleSchema,
  createHighSchoolSchema,
  createItemListSchema,
  createNodeRef,
  createOrganizationSchema,
  createPersonSchema,
  createPlaceSchema,
  createProfilePageSchema,
  createSoftwareSourceCodeSchema,
  createWebPageSchema,
  createWebSiteSchema,
  toJsonLd,
  type StructuredDataSchema,
} from "structured-data-generators";

// Factories preserve the literal @type
export const personType: "Person" = createPersonSchema({ name: "x" })["@type"];
export const articleType: "Article" | "BlogPosting" | "NewsArticle" = createArticleSchema({
  headline: "h",
  datePublished: "d",
})["@type"];

// @ts-expect-error: the factory stamps "@type", so options exclude it
export const stamped = createPersonSchema({ "@type": "Person", name: "x" });

// @ts-expect-error: headline and datePublished are required
export const missingRequired = createArticleSchema({});

// Results are assignable to the serializer's input union
export const graph: StructuredDataSchema[] = [
  createPersonSchema({ name: "x" }),
  createWebSiteSchema({ name: "x", url: "https://example.com" }),
];
export const single: string = toJsonLd(graph[0]);
export const many: string = toJsonLd(graph);

// toJsonLd accepts the output of every factory, on its own and inside a graph
export const everyFactory: StructuredDataSchema[] = [
  createArticleSchema({ headline: "h", datePublished: "d" }),
  createBreadcrumbListSchema([{ name: "Home", url: "https://example.com" }]),
  createCollectionPageRefSchema("https://example.com/blog"),
  createCollectionPageSchema({
    name: "n",
    url: "https://example.com",
    mainEntity: createItemListSchema([]),
  }),
  createCollegeOrUniversitySchema({ name: "x" }),
  createCountrySchema("United Kingdom"),
  createDefinedTermSchema({ name: "x" }),
  createEducationalCredentialSchema({ name: "x" }),
  createEducationalOrganizationSchema({ name: "x" }),
  createEmployeeRoleSchema({}),
  createHighSchoolSchema({ name: "x" }),
  createItemListSchema(["https://example.com/a"]),
  createItemListSchema(["https://example.com/a"], { itemKey: "url" }),
  createNodeRef("https://example.com/#website"),
  createOrganizationSchema({ name: "x" }),
  createPersonSchema({ name: "x" }),
  createPlaceSchema("London", "GB"),
  createProfilePageSchema({ mainEntity: createPersonSchema({ name: "x" }) }),
  createSoftwareSourceCodeSchema({ name: "x" }),
  createWebPageSchema({ "@id": "https://example.com/about" }),
  createWebSiteSchema({ name: "x", url: "https://example.com" }),
];
export const everyFactoryJson: string[] = everyFactory.map((schema) => toJsonLd(schema));
export const everyFactoryGraph: string = toJsonLd(everyFactory);
