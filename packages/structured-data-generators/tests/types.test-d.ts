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
  type ContactPointSchema,
  type ImageObjectSchema,
  type InteractionCounterSchema,
  type PostalAddressSchema,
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

// Every member of the union carries "@type", and each "@type" belongs to one member, so the union
// narrows on it without an `in` check first
export const narrowed = (schema: StructuredDataSchema): string => {
  switch (schema["@type"]) {
    case "Person":
      return schema.name;
    case "CollectionPage":
      return schema.name;
    default:
      return schema["@type"];
  }
};

// The new node types narrow on @type too
export const narrowedNew = (schema: StructuredDataSchema): string | number | undefined => {
  switch (schema["@type"]) {
    case "ImageObject":
      return schema.contentUrl;
    case "InteractionCounter":
      return schema.userInteractionCount;
    case "ContactPoint":
      return schema.contactType;
    case "PostalAddress":
      return schema.streetAddress;
    default:
      return schema["@type"];
  }
};

// The new factories preserve their literal @type
export const imageObjectType: "ImageObject" = createImageObjectSchema({ contentUrl: "u" })["@type"];
export const postalAddressType: "PostalAddress" = createPostalAddressSchema({})["@type"];
export const contactPointType: "ContactPoint" = createContactPointSchema({})["@type"];
export const interactionCounterType: "InteractionCounter" = createInteractionCounterSchema({
  interactionType: "https://schema.org/FollowAction",
  userInteractionCount: 1,
})["@type"];

// @ts-expect-error: an ImageObject needs its contentUrl
export const imageWithoutContentUrl = createImageObjectSchema({ url: "https://example.com/a.jpg" });

// @ts-expect-error: a counter needs both its interactionType and its userInteractionCount
export const counterWithoutCount = createInteractionCounterSchema({
  interactionType: "https://schema.org/FollowAction",
});

// Typed fixtures for the checks below. The exports-derived check above already covers toJsonLd
// accepting every new node type.
const image: ImageObjectSchema = createImageObjectSchema({
  contentUrl: "https://example.com/a.jpg",
});
const address: PostalAddressSchema = createPostalAddressSchema({ streetAddress: "1 Example St" });
const contact: ContactPointSchema = createContactPointSchema({ email: "a@example.com" });
const counter: InteractionCounterSchema = createInteractionCounterSchema({
  interactionType: "https://schema.org/LikeAction",
  userInteractionCount: 2,
});

// Organization takes a logo, addresses and contact points
export const organization = createOrganizationSchema({
  "@id": "https://example.com/#organization",
  name: "Example Corp",
  alternateName: ["EC"],
  legalName: "Example Corporation Ltd",
  logo: image,
  address: [address, "2 Example Road, Leeds"],
  contactPoint: [contact],
  email: "hello@example.com",
  telephone: "+1-555-555-0100",
});
export const organizationTextLogo = createOrganizationSchema({
  name: "x",
  logo: "https://example.com/logo.png",
  address: "1 Example Street, London",
  contactPoint: contact,
});

// image takes URLs and ImageObject nodes, alone or mixed in an array
export const personImages = createPersonSchema({
  name: "x",
  image: ["https://example.com/a.jpg", image],
});
export const articleImage = createArticleSchema({ headline: "h", datePublished: "d", image });
export const person = createPersonSchema({
  name: "x",
  alternateName: "y",
  identifier: ["https://orcid.org/0000-0002-1825-0097"],
  interactionStatistic: counter,
});

// ProfilePage takes any node as mainEntity, as schema.org's Thing range does
export const organizationProfile = createProfilePageSchema({ mainEntity: organization });
export const referencedProfile = createProfilePageSchema({
  mainEntity: createNodeRef("https://example.com/#person"),
});

// WebPage's new fields take nodes and references
export const page = createWebPageSchema({
  "@id": "https://example.com/a",
  name: "A",
  breadcrumb: createBreadcrumbListSchema([{ name: "Home" }]),
  primaryImageOfPage: image,
  mainEntity: articleImage,
  about: [createNodeRef("https://example.com/#person"), organization],
});
export const pageRefs = createWebPageSchema({
  "@id": "https://example.com/a",
  breadcrumb: createNodeRef("https://example.com/a#breadcrumb"),
  primaryImageOfPage: createNodeRef("https://example.com/a#primaryimage"),
  mainEntity: createNodeRef("https://example.com/a#article"),
  about: createNodeRef("https://example.com/#person"),
});
export const pageTextBreadcrumb = createWebPageSchema({ "@id": "u", breadcrumb: "Home > A" });

// schema.org's primaryImageOfPage takes an ImageObject, not a URL
export const pageImageUrl = createWebPageSchema({
  "@id": "u",
  // @ts-expect-error: a plain image URL is not an ImageObject
  primaryImageOfPage: "https://example.com/a.jpg",
});

// WebSite takes alternate names
export const website = createWebSiteSchema({ name: "x", alternateName: ["y", "z"], url: "u" });
