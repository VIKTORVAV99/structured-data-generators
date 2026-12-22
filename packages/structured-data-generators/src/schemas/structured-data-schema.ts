import type { AggregateOfferSchema } from "./aggregate-offer.js";
import type { AggregateRatingSchema } from "./aggregate-rating.js";
import type { ArticleSchema } from "./article.js";
import type { BlogSchema } from "./blog.js";
import type { BrandSchema } from "./brand.js";
import type { BreadcrumbListSchema } from "./breadcrumb-list.js";
import type { CollectionPageSchema } from "./collection-page.js";
import type { ContactPointSchema } from "./contact-point.js";
import type { CountrySchema } from "./country.js";
import type { DefinedTermSchema } from "./defined-term.js";
import type { EducationalCredentialSchema } from "./educational-credential.js";
import type {
  EducationalOrganizationSchema,
  CollegeOrUniversitySchema,
  HighSchoolSchema,
} from "./educational-organization.js";
import type { EmployeeRoleSchema } from "./employee-role.js";
import type { EventSchema } from "./event.js";
import type { GeoCoordinatesSchema } from "./geo-coordinates.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { InteractionCounterSchema } from "./interaction-counter.js";
import type { ItemListSchema } from "./item-list.js";
import type { ListItemSchema } from "./list-item.js";
import type { LocalBusinessSchema } from "./local-business.js";
import type { OfferSchema } from "./offer.js";
import type { OpeningHoursSpecificationSchema } from "./opening-hours-specification.js";
import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";
import type { PlaceSchema } from "./place.js";
import type { PostalAddressSchema } from "./postal-address.js";
import type { ProductSchema } from "./product.js";
import type { ProfilePageSchema } from "./profile-page.js";
import type { RatingSchema } from "./rating.js";
import type { ReviewSchema } from "./review.js";
import type { SoftwareApplicationSchema } from "./software-application.js";
import type { SoftwareSourceCodeSchema } from "./software-source-code.js";
import type { VirtualLocationSchema } from "./virtual-location.js";
import type { WebPageSchema } from "./web-page.js";
import type { WebSiteSchema } from "./web-site.js";

/**
 * Any node whose type schema.org places under [`CreativeWork`](https://schema.org/CreativeWork),
 * such as a site, a page, a blog or an article.
 *
 * The properties whose range in schema.org is a `CreativeWork` take it, such as `isPartOf`,
 * `mainEntityOfPage` and `license`.
 */
export type AnyCreativeWorkSchema =
  | WebSiteSchema
  | WebPageSchema
  | ProfilePageSchema
  | CollectionPageSchema
  | BlogSchema
  | ArticleSchema
  | SoftwareApplicationSchema
  | SoftwareSourceCodeSchema
  | ImageObjectSchema
  | ReviewSchema
  | EducationalCredentialSchema;

/**
 * An [`Organization`](https://schema.org/Organization) or one of its more specific types, such as a
 * school or a local business. A field that takes an organization takes any of them.
 */
export type AnyOrganizationSchema =
  | OrganizationSchema
  | EducationalOrganizationSchema
  | CollegeOrUniversitySchema
  | HighSchoolSchema
  | LocalBusinessSchema;

/**
 * A [`Place`](https://schema.org/Place) or one of its more specific types, such as a country or a
 * local business. A field that takes a place takes any of them. schema.org makes a school both an
 * organization and a place, like a local business.
 */
export type AnyPlaceSchema =
  | PlaceSchema
  | CountrySchema
  | LocalBusinessSchema
  | EducationalOrganizationSchema
  | CollegeOrUniversitySchema
  | HighSchoolSchema;

/**
 * An [`Offer`](https://schema.org/Offer) or an
 * [`AggregateOffer`](https://schema.org/AggregateOffer), its more specific type for a price range.
 * A field that takes an offer takes both.
 */
export type AnyOfferSchema = OfferSchema | AggregateOfferSchema;

/**
 * A [`Rating`](https://schema.org/Rating) or an
 * [`AggregateRating`](https://schema.org/AggregateRating), its more specific type for an average. A
 * field that takes a rating takes both.
 */
export type AnyRatingSchema = RatingSchema | AggregateRatingSchema;

/**
 * A [`ContactPoint`](https://schema.org/ContactPoint) or a
 * [`PostalAddress`](https://schema.org/PostalAddress), its more specific type for an address. A
 * field that takes a contact point takes both.
 */
export type AnyContactPointSchema = ContactPointSchema | PostalAddressSchema;

/**
 * Any node {@link toJsonLd} serializes, on its own or as part of a graph.
 *
 * Every member carries `@type`, and each `@type` belongs to one member, so the union narrows on
 * it. The two reference shapes, {@link NodeRefSchema} and {@link CollectionPageRefSchema}, are
 * left out for that reason: they go inside another node, not into `toJsonLd` on their own.
 */
export type StructuredDataSchema =
  | AnyCreativeWorkSchema
  | AnyOrganizationSchema
  | AnyPlaceSchema
  | AnyOfferSchema
  | AnyRatingSchema
  | AnyContactPointSchema
  | PersonSchema
  | EmployeeRoleSchema
  | BreadcrumbListSchema
  | ItemListSchema
  | ListItemSchema
  | DefinedTermSchema
  | GeoCoordinatesSchema
  | OpeningHoursSpecificationSchema
  | InteractionCounterSchema
  | ProductSchema
  | BrandSchema
  | EventSchema
  | VirtualLocationSchema;
