import type { ArticleSchema } from "./article.js";
import type { BreadcrumbListSchema } from "./breadcrumb-list.js";
import type { CollectionPageSchema, CollectionPageRefSchema } from "./collection-page.js";
import type { CountrySchema } from "./country.js";
import type { DefinedTermSchema } from "./defined-term.js";
import type { EducationalCredentialSchema } from "./educational-credential.js";
import type {
  EducationalOrganizationSchema,
  CollegeOrUniversitySchema,
  HighSchoolSchema,
} from "./educational-organization.js";
import type { EmployeeRoleSchema } from "./employee-role.js";
import type { ItemListSchema } from "./item-list.js";
import type { ListItemSchema } from "./list-item.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";
import type { PlaceSchema } from "./place.js";
import type { PostalAddressSchema } from "./postal-address.js";
import type { ProfilePageSchema } from "./profile-page.js";
import type { SoftwareSourceCodeSchema } from "./software-source-code.js";
import type { WebPageSchema } from "./web-page.js";
import type { WebSiteSchema } from "./web-site.js";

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
  | ItemListSchema
  | ListItemSchema
  | DefinedTermSchema
  | CollectionPageRefSchema
  | NodeRefSchema
  | PlaceSchema
  | CountrySchema
  | PostalAddressSchema;
