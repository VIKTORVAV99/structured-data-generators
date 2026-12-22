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
import type { ImageObjectSchema } from "./image-object.js";
import type { InteractionCounterSchema } from "./interaction-counter.js";
import type { ItemListSchema } from "./item-list.js";
import type { ListItemSchema } from "./list-item.js";
import type { OfferSchema } from "./offer.js";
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
 * Any node {@link toJsonLd} serializes, on its own or as part of a graph.
 *
 * Every member carries `@type`, and each `@type` belongs to one member, so the union narrows on
 * it. The two reference shapes, {@link NodeRefSchema} and {@link CollectionPageRefSchema}, are
 * left out for that reason: they go inside another node, not into `toJsonLd` on their own.
 */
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
  | ItemListSchema
  | ListItemSchema
  | DefinedTermSchema
  | PlaceSchema
  | CountrySchema
  | PostalAddressSchema
  | ImageObjectSchema
  | ContactPointSchema
  | InteractionCounterSchema
  | SoftwareApplicationSchema
  | OfferSchema
  | RatingSchema
  | AggregateRatingSchema
  | ReviewSchema
  | ProductSchema
  | BrandSchema
  | AggregateOfferSchema
  | EventSchema
  | VirtualLocationSchema
  | BlogSchema;
