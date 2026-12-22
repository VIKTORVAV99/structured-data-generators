// Compile-time assertions, checked by `tsc --noEmit` and never executed
// (the filename does not match the node --test glob).
import {
  createArticleSchema,
  createBreadcrumbListSchema,
  createContactPointSchema,
  createImageObjectSchema,
  createInteractionCounterSchema,
  createNodeRef,
  createOrganizationSchema,
  createPersonSchema,
  createPostalAddressSchema,
  createProfilePageSchema,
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

// toJsonLd accepts the output of every node factory, on its own and inside a graph. The factories
// are read off the package's exports, so one added later fails here until its node type joins the
// union. The two reference factories are the exception: what they build goes
// inside another node, and adding it to the union would break the narrowing pinned below.
type Package = typeof import("structured-data-generators");
type ReferenceFactory = "createNodeRef" | "createCollectionPageRefSchema";
type NodeFactory = Exclude<Extract<keyof Package, `create${string}`>, ReferenceFactory>;
declare const anyNode: ReturnType<Package[NodeFactory]>;
export const anyNodeJson: string = toJsonLd(anyNode);
export const anyNodeGraph: string = toJsonLd([anyNode]);
// Every node type has an "@id" field, so any node can be referenced
export const anyNodeId: string | undefined = anyNode["@id"];

// Every member of the union carries "@type", and each "@type" belongs to one member, so the union
// narrows on it without an `in` check first
export const narrowed = (schema: StructuredDataSchema): string => {
  switch (schema["@type"]) {
    case "Person":
      return schema.name;
    case "CollectionPage":
      return schema.name;
    case "ImageObject":
      return schema.contentUrl;
    case "InteractionCounter":
      return schema.interactionType;
    default:
      return schema["@type"];
  }
};

// @ts-expect-error: an ImageObject needs its contentUrl
export const imageWithoutContentUrl = createImageObjectSchema({ url: "https://example.com/a.jpg" });

// @ts-expect-error: a counter needs both its interactionType and its userInteractionCount
export const counterWithoutCount = createInteractionCounterSchema({
  interactionType: "https://schema.org/FollowAction",
});

export const pageImageUrl = createWebPageSchema({
  "@id": "u",
  // @ts-expect-error: schema.org's primaryImageOfPage takes an ImageObject, not a URL
  primaryImageOfPage: "https://example.com/a.jpg",
});

// The union arms below are ones the runtime tests in schemas.test.ts don't reach
const image = createImageObjectSchema({ contentUrl: "https://example.com/a.jpg" });
const organization = createOrganizationSchema({
  name: "x",
  address: [createPostalAddressSchema({ streetAddress: "1 Example St" }), "2 Example Road, Leeds"],
  contactPoint: createContactPointSchema({ email: "a@example.com" }),
});
export const organizationText = createOrganizationSchema({
  name: "x",
  logo: "https://example.com/logo.png",
  address: "1 Example Street, London",
});
export const person = createPersonSchema({
  name: "x",
  identifier: ["https://orcid.org/0000-0002-1825-0097"],
  interactionStatistic: createInteractionCounterSchema({
    interactionType: "https://schema.org/LikeAction",
    userInteractionCount: 2,
  }),
});
export const referencedProfile = createProfilePageSchema({
  mainEntity: createNodeRef("https://example.com/#person"),
});
export const page = createWebPageSchema({
  "@id": "https://example.com/a",
  breadcrumb: createBreadcrumbListSchema([{ name: "Home" }]),
  primaryImageOfPage: image,
  mainEntity: createArticleSchema({ headline: "h", datePublished: "d" }),
  about: organization,
});
export const pageTextBreadcrumb = createWebPageSchema({ "@id": "u", breadcrumb: "Home > A" });
