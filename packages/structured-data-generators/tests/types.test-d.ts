// Compile-time assertions, checked by `tsc --noEmit` and never executed
// (the filename does not match the node --test glob).
import {
  createAggregateOfferSchema,
  createAggregateRatingSchema,
  createArticleSchema,
  createBlogSchema,
  createBrandSchema,
  createBreadcrumbListSchema,
  createCollectionPageRefSchema,
  createCollectionPageSchema,
  createCollegeOrUniversitySchema,
  createContactPointSchema,
  createCountrySchema,
  createDefinedTermSchema,
  createEducationalCredentialSchema,
  createEmployeeRoleSchema,
  createEventSchema,
  createGeoCoordinatesSchema,
  createImageObjectSchema,
  createInteractionCounterSchema,
  createItemListSchema,
  createLocalBusinessSchema,
  createNodeRef,
  createOfferSchema,
  createOpeningHoursSpecificationSchema,
  createOrganizationSchema,
  createPersonSchema,
  createPlaceSchema,
  createPostalAddressSchema,
  createProductSchema,
  createProfilePageSchema,
  createRatingSchema,
  createReviewSchema,
  createSoftwareApplicationSchema,
  createSoftwareSourceCodeSchema,
  createVirtualLocationSchema,
  createWebPageSchema,
  createWebSiteSchema,
  toJsonLd,
  type AnyContactPointSchema,
  type AnyCreativeWorkSchema,
  type AnyOfferSchema,
  type AnyOrganizationSchema,
  type AnyPlaceSchema,
  type AnyRatingSchema,
  type ContactPointSchema,
  type DayOfWeek,
  type EventAttendanceModeEnumeration,
  type EventStatusType,
  type ItemAvailability,
  type NodeRefSchema,
  type OfferItemCondition,
  type OfferSchema,
  type OrganizationSchema,
  type PlaceSchema,
  type RatingSchema,
  type StructuredDataSchema,
  type WebPageSchema,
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

// Each parent type that has modelled subtypes, with the union of them all. A node type with every
// field of the parent extends it, so it belongs in the union, and a field that takes the parent takes
// the whole union. The error names the types left out and the fields that are too narrow, as
// "Type.field". An AggregateOffer has no `price`, so that field doesn't count. schema.org's
// CreativeWork isn't modelled, so the fields that every creative work has stand in for it. A Country
// has none of Place's own fields, so this can't tell that it's a place.
type Unions =
  | [OrganizationSchema, AnyOrganizationSchema]
  | [PlaceSchema, AnyPlaceSchema]
  | [Omit<OfferSchema, "price">, AnyOfferSchema]
  | [RatingSchema, AnyRatingSchema]
  | [ContactPointSchema, AnyContactPointSchema]
  | [Pick<WebPageSchema, "isPartOf" | "about" | "mentions">, AnyCreativeWorkSchema];
type AnyNode = typeof anyNode;
type SubtypeOf<Parent, Node = AnyNode> = Node extends { "@type": string }
  ? [keyof Parent] extends [keyof Node]
    ? Node
    : never
  : never;
type OneOf<Value> = Value extends readonly (infer Element)[] ? Element : Value;
type FieldsWithout<Parent, Union, Node = AnyNode> = Node extends { "@type": string }
  ? {
      [Field in keyof Node & string]-?: [Parent] extends [OneOf<Node[Field]>]
        ? [Union] extends [OneOf<Node[Field]>]
          ? never
          : `${Node["@type"]}.${Field}`
        : never;
    }[keyof Node & string]
  : never;
type Gaps<Pair = Unions> = Pair extends [infer Parent, infer Union]
  ? Exclude<SubtypeOf<Parent>, Union>["@type"] | FieldsWithout<Parent, Union>
  : never;
type None<Problems extends never> = Problems;
export type UnionGaps = None<Gaps>;

// A field that takes a node also takes a reference to one. The exception is a list's
// `itemListElement`, which the list factories build themselves.
type FieldsWithoutReference<Node = AnyNode> = Node extends { "@type": string }
  ? {
      [Field in keyof Node & string]-?: [Extract<OneOf<Node[Field]>, { "@type": string }>] extends [
        never,
      ]
        ? never
        : NodeRefSchema extends OneOf<Node[Field]>
          ? never
          : `${Node["@type"]}.${Field}`;
    }[keyof Node & string]
  : never;
export type UnreferencedFields = None<
  Exclude<FieldsWithoutReference, `${"ItemList" | "BreadcrumbList"}.itemListElement`>
>;

// A field that takes an array also takes one value. A list's `itemListElement` is the exception again.
type ArrayOnlyFields<Node = AnyNode> = Node extends { "@type": string }
  ? {
      [Field in keyof Node & string]-?: [NonNullable<Node[Field]>] extends [readonly unknown[]]
        ? `${Node["@type"]}.${Field}`
        : never;
    }[keyof Node & string]
  : never;
export type FieldsWithoutOneValue = None<
  Exclude<ArrayOnlyFields, `${"ItemList" | "BreadcrumbList"}.itemListElement`>
>;

// A field takes the same values on every type that has it. The exception is `worksFor` on an
// EmployeeRole, because a role has one employer.
type ValueOf<Field extends PropertyKey, Node = AnyNode> = Node extends unknown
  ? Field extends keyof Node
    ? NonNullable<Node[Field]>
    : never
  : never;
type NarrowerFields<Node = AnyNode> = Node extends { "@type": string }
  ? {
      [Field in Exclude<keyof Node & string, "@type">]-?: [ValueOf<Field>] extends [
        NonNullable<Node[Field]>,
      ]
        ? never
        : `${Node["@type"]}.${Field}`;
    }[Exclude<keyof Node & string, "@type">]
  : never;
export type UnevenFields = None<Exclude<NarrowerFields, "EmployeeRole.worksFor">>;

// Every member of the union carries "@type", and each "@type" belongs to one member, so the union
// narrows on it without an `in` check first
export const narrowed = (schema: StructuredDataSchema): string => {
  switch (schema["@type"]) {
    case "Person":
      return schema.name;
    case "CollectionPage":
      return schema.name;
    case "ProfilePage":
      return String(schema.inLanguage);
    case "HighSchool":
      return String(schema.legalName);
    case "PostalAddress":
      return String(schema.contactType);
    case "ImageObject":
      return schema.contentUrl;
    case "InteractionCounter":
      return schema.interactionType;
    case "VideoGame":
      return schema.name;
    case "AggregateRating":
      return String(schema.ratingCount);
    case "Product":
      return String(schema.sku);
    case "Brand":
      return String(schema.slogan);
    case "AggregateOffer":
      return String(schema.lowPrice);
    case "MusicEvent":
      return String(schema.startDate);
    case "VirtualLocation":
      return String(schema.url);
    case "Blog":
      return schema.name;
    case "CafeOrCoffeeShop":
      return String(schema.priceRange);
    case "GeoCoordinates":
      return String(schema.latitude);
    case "OpeningHoursSpecification":
      return String(schema.opens);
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

// @ts-expect-error: an app needs its name
export const appWithoutName = createSoftwareApplicationSchema({ url: "https://example.com" });

// @ts-expect-error: "Game" is not one of the application types
export const appOfUnknownType = createSoftwareApplicationSchema({ "@type": "Game", name: "x" });

// @ts-expect-error: a Rating needs its ratingValue
export const ratingWithoutValue = createRatingSchema({ bestRating: 5 });

// @ts-expect-error: an AggregateRating needs its ratingValue
export const aggregateRatingWithoutValue = createAggregateRatingSchema({ ratingCount: 2 });

export const appWithPlainRating = createSoftwareApplicationSchema({
  name: "x",
  // @ts-expect-error: aggregateRating takes an AggregateRating, not one review's Rating
  aggregateRating: createRatingSchema({ ratingValue: 5 }),
});

// @ts-expect-error: availability takes the member's full URL, not its bare name
export const bareAvailability = createOfferSchema({ availability: "InStock" });

export const misspelledAvailability = createOfferSchema({
  // @ts-expect-error: the member is "InStock", with a capital S
  availability: "https://schema.org/Instock",
});

// Every member of schema.org's ItemAvailability. A Record needs each key and rejects any other, so
// this fails if a member goes missing or an extra one appears.
export const availabilities: Record<ItemAvailability, true> = {
  "https://schema.org/BackOrder": true,
  "https://schema.org/Discontinued": true,
  "https://schema.org/InStock": true,
  "https://schema.org/InStoreOnly": true,
  "https://schema.org/LimitedAvailability": true,
  "https://schema.org/MadeToOrder": true,
  "https://schema.org/OnlineOnly": true,
  "https://schema.org/OutOfStock": true,
  "https://schema.org/PreOrder": true,
  "https://schema.org/PreSale": true,
  "https://schema.org/Reserved": true,
  "https://schema.org/SoldOut": true,
};

// @ts-expect-error: itemCondition takes the member's full URL, not its bare name
export const bareCondition = createOfferSchema({ itemCondition: "NewCondition" });

// Every member of schema.org's OfferItemCondition, checked the same way
export const conditions: Record<OfferItemCondition, true> = {
  "https://schema.org/DamagedCondition": true,
  "https://schema.org/NewCondition": true,
  "https://schema.org/RefurbishedCondition": true,
  "https://schema.org/UsedCondition": true,
};

// @ts-expect-error: a Product needs its name
export const productWithoutName = createProductSchema({ sku: "ANV-100" });

// @ts-expect-error: a Brand needs its name
export const brandWithoutName = createBrandSchema({ url: "https://example.com" });

// @ts-expect-error: schema.org's brand takes a Brand or an Organization, not text
export const productWithTextBrand = createProductSchema({ name: "x", brand: "Example Tools" });

// @ts-expect-error: an Event needs its name
export const eventWithoutName = createEventSchema({ startDate: "2026-09-18" });

// @ts-expect-error: "Concert" is not one of the event types
export const eventOfUnknownType = createEventSchema({ "@type": "Concert", name: "x" });

// @ts-expect-error: eventStatus takes the member's full URL, not its bare name
export const bareStatus = createEventSchema({ name: "x", eventStatus: "EventCancelled" });

// Every member of schema.org's EventStatusType, checked the same way
export const statuses: Record<EventStatusType, true> = {
  "https://schema.org/EventCancelled": true,
  "https://schema.org/EventMovedOnline": true,
  "https://schema.org/EventPostponed": true,
  "https://schema.org/EventRescheduled": true,
  "https://schema.org/EventScheduled": true,
};

export const bareAttendanceMode = createEventSchema({
  name: "x",
  // @ts-expect-error: eventAttendanceMode takes the member's full URL, not its bare name
  eventAttendanceMode: "OnlineEventAttendanceMode",
});

// Every member of schema.org's EventAttendanceModeEnumeration, checked the same way
export const attendanceModes: Record<EventAttendanceModeEnumeration, true> = {
  "https://schema.org/MixedEventAttendanceMode": true,
  "https://schema.org/OfflineEventAttendanceMode": true,
  "https://schema.org/OnlineEventAttendanceMode": true,
};

// @ts-expect-error: a LocalBusiness needs its name, like an Organization, though a Place doesn't
export const businessWithoutName = createLocalBusinessSchema({ priceRange: "$$" });

export const businessOfUnknownType = createLocalBusinessSchema({
  // @ts-expect-error: schema.org calls it "CafeOrCoffeeShop"
  "@type": "CoffeeShop",
  name: "x",
});

// @ts-expect-error: coordinates need both a latitude and a longitude
export const geoWithoutLongitude = createGeoCoordinatesSchema({ latitude: 51.52 });

// @ts-expect-error: dayOfWeek takes the member's full URL, not its bare name
export const bareDay = createOpeningHoursSpecificationSchema({ dayOfWeek: "Monday" });

// Every member of schema.org's DayOfWeek, checked the same way
export const days: Record<DayOfWeek, true> = {
  "https://schema.org/Monday": true,
  "https://schema.org/Tuesday": true,
  "https://schema.org/Wednesday": true,
  "https://schema.org/Thursday": true,
  "https://schema.org/Friday": true,
  "https://schema.org/Saturday": true,
  "https://schema.org/Sunday": true,
  "https://schema.org/PublicHolidays": true,
};

// @ts-expect-error: a Blog needs its name
export const blogWithoutName = createBlogSchema({ url: "https://example.com/blog" });

export const blogInPerson = createBlogSchema({
  name: "x",
  // @ts-expect-error: isPartOf takes a creative work, not the person who runs the blog
  isPartOf: createPersonSchema({ name: "x" }),
});

// @ts-expect-error: an entry is the value of the item's `item`, not an object that picks its key
export const listOfUrlObjects = createItemListSchema([{ url: "https://example.com/blog/a" }]);

// @ts-expect-error: a place built from a locality needs its country too
export const placeWithoutCountry = createPlaceSchema("London");

// WebPage's mainEntity and url are optional, but its subtypes still require them
// @ts-expect-error: a ProfilePage needs its mainEntity
export const profileWithoutEntity = createProfilePageSchema({ url: "https://example.com/about" });
// @ts-expect-error: a CollectionPage needs its url
export const listingWithoutUrl = createCollectionPageSchema({
  name: "x",
  mainEntity: createItemListSchema([]),
});

// @ts-expect-error: an AggregateOffer takes every Offer field but price, which lowPrice replaces
export const aggregateOfferWithPrice = createAggregateOfferSchema({ price: 1 });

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
export const app = createSoftwareApplicationSchema({
  name: "x",
  image: [image, "https://example.com/a.jpg"],
  screenshot: image,
  operatingSystem: "Android",
  softwareRequirements: "Java 21",
  featureList: "Sync",
  inLanguage: "en",
  author: [createPersonSchema({ name: "x" }), organization],
  publisher: createPersonSchema({ name: "x" }),
  offers: createOfferSchema({ seller: createPersonSchema({ name: "x" }) }),
  review: createReviewSchema({ author: organization }),
});
const offer = createOfferSchema({ price: 1 });
const priceRange = createAggregateOfferSchema({ offers: offer, seller: person });
export const appWithPriceRange = createSoftwareApplicationSchema({ name: "x", offers: priceRange });
export const appWithMixedOffers = createSoftwareApplicationSchema({
  name: "x",
  offers: [offer, priceRange],
});
export const product = createProductSchema({
  name: "x",
  image,
  brand: organization,
  category: "Tools",
  color: "Black",
  material: "Steel",
  size: createDefinedTermSchema({ name: "Large", termCode: "L" }),
  offers: priceRange,
  review: createReviewSchema({}),
});
export const coBrandedProduct = createProductSchema({
  name: "x",
  image: "https://example.com/a.jpg",
  brand: [createBrandSchema({ name: "x", logo: "https://example.com/logo.png" }), organization],
  material: product,
  offers: offer,
});
export const standaloneRating = createAggregateRatingSchema({
  ratingValue: "4.5",
  itemReviewed: app,
});
export const standaloneReview = createReviewSchema({ itemReviewed: app });
export const pageTextBreadcrumb = createWebPageSchema({ "@id": "u", breadcrumb: "Home > A" });
export const onlineEvent = createEventSchema({
  name: "x",
  image,
  previousStartDate: "2026-06-18",
  eventStatus: "https://schema.org/EventRescheduled",
  location: createVirtualLocationSchema({ url: "https://example.com/live" }),
  organizer: [person, organization],
  performer: person,
  sponsor: [person, organization],
  offers: offer,
  inLanguage: "en",
  subEvent: createEventSchema({ name: "x", location: "Room 1", offers: priceRange }),
  review: createReviewSchema({}),
});
export const eventAtPlace = createEventSchema({
  name: "x",
  image: "https://example.com/a.jpg",
  location: createPlaceSchema({ name: "x" }),
  performer: organization,
});
export const eventAtAddress = createEventSchema({
  name: "x",
  location: createPostalAddressSchema({ streetAddress: "1 Example St" }),
});
const bar = createLocalBusinessSchema({
  "@type": "BarOrPub",
  name: "x",
  address: "1 Example Street, London",
  openingHours: "Mo-Su 18:00-02:00",
  currenciesAccepted: "GBP",
  paymentAccepted: "Cash",
});
export const eventAtBusiness = createEventSchema({ name: "x", location: bar });
export const eventAtBusinessAndOnline = createEventSchema({
  name: "x",
  location: [bar, createVirtualLocationSchema({ url: "https://example.com/live" })],
});
export const geoAsText = createGeoCoordinatesSchema({
  latitude: 51.52,
  longitude: "-0.097",
  elevation: 18,
  address: "1 Example Street, London",
  addressCountry: "GB",
});
const site = createWebSiteSchema({ name: "x", url: "https://example.com" });
const blog = createBlogSchema({
  name: "x",
  image,
  author: person,
  publisher: person,
  blogPost: createNodeRef("https://example.com/blog/a#article"),
  inLanguage: "en",
  about: person,
  keywords: createDefinedTermSchema({ name: "x" }),
  isPartOf: site,
  mainEntityOfPage: createNodeRef("https://example.com/blog"),
});
export const postInBlog = createArticleSchema({
  headline: "h",
  datePublished: "d",
  isPartOf: blog,
});
export const articleOnSite = createArticleSchema({
  "@type": "Article",
  headline: "h",
  datePublished: "d",
  isPartOf: site,
});
export const blogOfOnePost = createBlogSchema({
  name: "x",
  image: "https://example.com/a.jpg",
  author: organization,
  blogPost: postInBlog,
  keywords: "a, b",
  isPartOf: createNodeRef("https://example.com/#website"),
  mainEntityOfPage: createCollectionPageSchema({
    name: "x",
    url: "https://example.com/blog",
    mainEntity: createItemListSchema([]),
    about: blog,
  }),
});
export const blogAtUrl = createBlogSchema({
  name: "x",
  mainEntityOfPage: "https://example.com/blog",
});

// isPartOf, about, mentions and a list's items take schema.org's whole range, not only a reference or
// a URL, and an image takes a description
export const pageOnSite = createWebPageSchema({ "@id": "u", isPartOf: site });
export const profileOnSite = createProfilePageSchema({ mainEntity: person, isPartOf: site });
const listing = createCollectionPageSchema({
  name: "x",
  url: "https://example.com/blog",
  mainEntity: createItemListSchema([]),
  isPartOf: site,
});
export const tagPageOfBlog = createCollectionPageSchema({
  name: "x",
  url: "https://example.com/blog/tag/x",
  mainEntity: createItemListSchema([]),
  isPartOf: blog,
});
export const postUnderPages = createArticleSchema({
  headline: "h",
  datePublished: "d",
  isPartOf: [listing, page, "https://example.com/blog"],
});
export const articleOnSubjects = createArticleSchema({
  headline: "h",
  datePublished: "d",
  about: person,
  mentions: organization,
});
export const blogUnderListing = createBlogSchema({ name: "x", isPartOf: listing });
export const imageWithAltText = createImageObjectSchema({
  contentUrl: "https://example.com/a.jpg",
  description: "x",
});
export const listOfPosts = createItemListSchema([
  { "@id": "https://example.com/blog/a#article" },
  postInBlog,
]);

// A field that takes a type also takes its more specific types. schema.org makes a school and a local
// business both an organization and a place.
const university = createCollegeOrUniversitySchema({ name: "x" });
const country = createCountrySchema("x");
export const personAtSubtypes = createPersonSchema({
  name: "x",
  worksFor: [university, bar],
  alumniOf: [organization, bar],
  homeLocation: university,
  birthPlace: bar,
});
export const roleAtSchool = createEmployeeRoleSchema({ worksFor: university });
export const credentialFromCompany = createEducationalCredentialSchema({
  name: "x",
  recognizedBy: organization,
});
export const articleBySchool = createArticleSchema({
  headline: "h",
  datePublished: "d",
  author: [university, bar],
  publisher: university,
});
export const codeByCompany = createSoftwareSourceCodeSchema({ name: "x", author: organization });
export const siteOfBusiness = createWebSiteSchema({
  name: "x",
  url: "https://example.com",
  author: bar,
  publisher: university,
});
export const imageByBusiness = createImageObjectSchema({
  contentUrl: "https://example.com/a.jpg",
  creator: bar,
});
export const eventAtSchool = createEventSchema({
  name: "x",
  location: [university, country],
  organizer: university,
  performer: bar,
  sponsor: [bar, university],
});
export const productOfBusiness = createProductSchema({
  name: "x",
  brand: bar,
  manufacturer: bar,
  offers: createAggregateOfferSchema({ offers: [priceRange], seller: bar }),
});
export const organizationAtSubtypes = createOrganizationSchema({
  name: "x",
  location: bar,
  contactPoint: createPostalAddressSchema({ telephone: "+1-555-555-0100" }),
});
export const supportForSchool = createContactPointSchema({ areaServed: [university, country] });
export const reviewWithAverage = createReviewSchema({
  reviewRating: createAggregateRatingSchema({ ratingValue: 4 }),
});

// mainEntityOfPage and license take what isPartOf does, because schema.org gives them the same range
export const personOnPages = createPersonSchema({
  name: "x",
  mainEntityOfPage: ["https://example.com/about", referencedProfile],
});
export const articleOnProfile = createArticleSchema({
  headline: "h",
  datePublished: "d",
  mainEntityOfPage: referencedProfile,
  keywords: ["a", createDefinedTermSchema({ name: "x" })],
});
export const licensedImage = createImageObjectSchema({
  contentUrl: "https://example.com/a.jpg",
  license: page,
  acquireLicensePage: page,
});

// These fields take the node types in schema.org's range, not only text
const term = createDefinedTermSchema({ name: "x" });
const address = createPostalAddressSchema({ addressCountry: country });
export const expert = createPersonSchema({
  name: "x",
  jobTitle: term,
  knowsAbout: [term, app, "Mathematics"],
  homeLocation: address,
});
export const credentialByText = createEducationalCredentialSchema({
  name: "x",
  credentialCategory: "Degree",
  educationalLevel: term,
});
export const offerInCategory = createOfferSchema({ category: term });
export const productInCategories = createProductSchema({ name: "x", category: ["Tools", term] });
export const organizationAtAddress = createOrganizationSchema({ name: "x", location: address });
export const organizationOnline = createOrganizationSchema({
  name: "x",
  location: createVirtualLocationSchema({ url: "https://example.com" }),
});
export const pageOfBlog = createCollectionPageSchema({
  name: "x",
  url: "https://example.com/blog",
  mainEntity: blog,
});

// Every creative work has these three fields. Reading one off the union fails if a member lacks it.
declare const work: AnyCreativeWorkSchema;
export const workFields = [work.isPartOf, work.about, work.mentions];

// A reference stands in for a node, alone or in an array
const ref = createNodeRef("https://example.com/#x");
export const referencingArticle = createArticleSchema({
  headline: "h",
  datePublished: "d",
  author: [ref, person],
  publisher: ref,
  image: ref,
});
export const referencingProduct = createProductSchema({
  name: "x",
  brand: ref,
  offers: [ref, offer],
  aggregateRating: ref,
  review: ref,
});
export const authorOfWrongType = createArticleSchema({
  headline: "h",
  datePublished: "d",
  // @ts-expect-error: a page isn't an author, and its required "@id" doesn't make it a reference
  author: createWebPageSchema({ "@id": "https://example.com/#page", url: "https://example.com" }),
});
export const authorWithoutType = createArticleSchema({
  headline: "h",
  datePublished: "d",
  // @ts-expect-error: a node needs its "@type", and a reference has no name or url
  author: { "@id": "https://example.com/#ada", name: "Ada", url: "https://example.com" },
});

// No node passes as a reference, even one whose "@id" is set. The error names the types that do.
export type NodesAsReferences = None<Extract<AnyNode & { "@id": string }, NodeRefSchema>["@type"]>;

// A reference can say what type it refers to, and an interface can extend it
interface LabelledSiteRef extends NodeRefSchema {
  "@type": "WebSite";
  label: string;
}
declare const siteRef: LabelledSiteRef;
export const pageOfReferences = createWebPageSchema({
  "@id": "u",
  isPartOf: [
    ref,
    siteRef,
    { "@id": "https://example.com/#website" },
    { "@type": "WebSite", "@id": "https://example.com/#website" },
    createCollectionPageRefSchema("https://example.com/blog"),
  ],
});

// An `in` check on "@type" tells a node from a reference
declare const nodeOrReference: StructuredDataSchema | NodeRefSchema;
export const onlyNode: StructuredDataSchema | undefined =
  "@type" in nodeOrReference ? nodeOrReference : undefined;

// These fields take several values, because schema.org's property makes sense more than once. One type
// per property is enough: `UnevenFields` holds the others to it.
const both = [person, organization];
export const jointArticle = createArticleSchema({
  headline: "h",
  datePublished: "d",
  inLanguage: ["en", "fr"],
  publisher: both,
});
export const jointOffer = createOfferSchema({ seller: both, category: ["Subscription", term] });
export const jointProduct = createProductSchema({ name: "x", manufacturer: [organization, bar] });
export const jointCredential = createEducationalCredentialSchema({
  name: "x",
  recognizedBy: [university, organization],
});
export const personWithTwoHomes = createPersonSchema({
  name: "x",
  homeLocation: ["London", country],
});
export const organizationWithOffices = createOrganizationSchema({
  name: "x",
  location: [address, bar, "Remote"],
});
export const placeWithTwoAddresses = createPlaceSchema({ address: [address, "1 Example Street"] });
export const personWithTwoJobs = createPersonSchema({
  name: "x",
  jobTitle: ["Mathematician", term, ref],
});
export const productInTwoSizes = createProductSchema({ name: "x", size: ["US 10", term, ref] });
export const pageWithTwoEntities = createWebPageSchema({
  "@id": "u",
  // @ts-expect-error: schema.org reserves mainEntity for the primary entity, and about takes several
  mainEntity: both,
});
