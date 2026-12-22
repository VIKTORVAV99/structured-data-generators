import type { OrganizationSchema } from "./organization.js";
import type { PlaceSchema } from "./place.js";

const localBusinessType = "LocalBusiness" as const;

/**
 * The `@type` of a {@link LocalBusinessSchema}: schema.org's
 * [`LocalBusiness`](https://schema.org/LocalBusiness), or one of its more specific types for a common
 * kind of business. For a kind that isn't listed, use the general type of its group, such as `Store`
 * for a toy store.
 */
export type LocalBusinessType =
  | "LocalBusiness"
  | "AccountingService"
  | "ArtGallery"
  | "AutoDealer"
  | "AutomotiveBusiness"
  | "AutoRental"
  | "AutoRepair"
  | "Bakery"
  | "BankOrCreditUnion"
  | "BarOrPub"
  | "BeautySalon"
  | "BedAndBreakfast"
  | "BookStore"
  | "CafeOrCoffeeShop"
  | "ChildCare"
  | "ClothingStore"
  | "ConvenienceStore"
  | "DaySpa"
  | "Dentist"
  | "Electrician"
  | "ElectronicsStore"
  | "EntertainmentBusiness"
  | "ExerciseGym"
  | "FastFoodRestaurant"
  | "FinancialService"
  | "Florist"
  | "FoodEstablishment"
  | "GasStation"
  | "GeneralContractor"
  | "GroceryStore"
  | "HairSalon"
  | "HardwareStore"
  | "HealthAndBeautyBusiness"
  | "HealthClub"
  | "HomeAndConstructionBusiness"
  | "Hostel"
  | "Hotel"
  | "InsuranceAgency"
  | "LegalService"
  | "Library"
  | "LodgingBusiness"
  | "MedicalBusiness"
  | "MedicalClinic"
  | "Motel"
  | "MovieTheater"
  | "NightClub"
  | "Pharmacy"
  | "Physician"
  | "Plumber"
  | "RealEstateAgent"
  | "Resort"
  | "Restaurant"
  | "ShoppingCenter"
  | "SportsActivityLocation"
  | "StadiumOrArena"
  | "Store"
  | "TravelAgency";

/**
 * A schema.org [`LocalBusiness`](https://schema.org/LocalBusiness) or one of its more specific types,
 * as built by {@link createLocalBusinessSchema}.
 */
// schema.org makes it both an Organization and a Place, so it extends both. `address` is the one
// field they declare with different types: Organization's also takes an array, so Place's is left out.
export interface LocalBusinessSchema
  extends Omit<OrganizationSchema, "@type">, Omit<PlaceSchema, "@type" | "address"> {
  /** The business type. */
  "@type": LocalBusinessType;
  /**
   * Canonical identifier for the business node, such as `"https://example.com/#cafe"`. Other nodes
   * can reference the business by this `@id`.
   */
  "@id"?: string;
  /** The business's [name](https://schema.org/name). */
  name: string;
  /**
   * The business's [address](https://schema.org/address), where customers find it, as text or a
   * {@link PostalAddressSchema}, or an array of them.
   */
  address?: OrganizationSchema["address"];
  /**
   * The business's general [opening hours](https://schema.org/openingHours) as text, with two-letter
   * days and 24-hour times, such as `"Mo-Fr 08:00-18:00"` or `"Tu,Th 16:00-20:00"`, or an array of
   * them. `openingHoursSpecification` also covers closed days, holidays and seasonal hours.
   */
  openingHours?: string | string[];
  /** How [expensive](https://schema.org/priceRange) the business is, as text such as `"$$$"`. */
  priceRange?: string;
  /**
   * One or more [currencies](https://schema.org/currenciesAccepted) the business accepts, as ISO 4217
   * codes such as `"USD"`, or as ticker symbols such as `"BTC"` for cryptocurrencies.
   */
  currenciesAccepted?: string | string[];
  /**
   * One or more [ways to pay](https://schema.org/paymentAccepted), such as `"Cash"` or
   * `"Credit Card"`.
   */
  paymentAccepted?: string | string[];
}

/**
 * Builds a schema.org [`LocalBusiness`](https://schema.org/LocalBusiness) node for a business with a
 * physical location, or one branch of it, such as a café, a shop or a clinic.
 *
 * `@type` defaults to `LocalBusiness`. Pass a more specific type when one fits, such as `Restaurant`,
 * `CafeOrCoffeeShop`, `Store`, `Dentist` or `Hotel`.
 *
 * @remarks
 * A local business is both an organization and a place in schema.org, so it takes every field
 * {@link createOrganizationSchema} and {@link createPlaceSchema} do.
 *
 * Google's
 * [local business](https://developers.google.com/search/docs/appearance/structured-data/local-business)
 * result needs an `address`.
 *
 * @example
 * ```ts
 * const cafe = createLocalBusinessSchema({
 *   "@type": "CafeOrCoffeeShop", // defaults to "LocalBusiness"
 *   "@id": "https://cafe.example.com/#cafe",
 *   name: "Example Café",
 *   url: "https://cafe.example.com",
 *   telephone: "+44-20-7946-0000",
 *   address: createPostalAddressSchema({
 *     streetAddress: "1 Example Street",
 *     addressLocality: "London",
 *     postalCode: "EC1A 1AA",
 *     addressCountry: "GB",
 *   }),
 *   geo: createGeoCoordinatesSchema({ latitude: 51.52, longitude: -0.097 }),
 *   openingHoursSpecification: [
 *     createOpeningHoursSpecificationSchema({
 *       dayOfWeek: [
 *         "https://schema.org/Monday",
 *         "https://schema.org/Tuesday",
 *         "https://schema.org/Wednesday",
 *         "https://schema.org/Thursday",
 *         "https://schema.org/Friday",
 *       ],
 *       opens: "07:30",
 *       closes: "18:00",
 *     }),
 *     createOpeningHoursSpecificationSchema({
 *       dayOfWeek: "https://schema.org/Saturday",
 *       opens: "09:00",
 *       closes: "16:00",
 *     }),
 *   ],
 *   priceRange: "££",
 *   currenciesAccepted: "GBP",
 *   paymentAccepted: ["Cash", "Credit Card"],
 * });
 * ```
 *
 * @see {@link createPostalAddressSchema} and {@link createGeoCoordinatesSchema} for where it is
 * @see {@link createOpeningHoursSpecificationSchema} for when it is open
 * @see {@link createAggregateRatingSchema} and {@link createReviewSchema} for its ratings and
 * reviews
 * @see {@link createOrganizationSchema} for a company as a whole, such as the chain a branch is part
 * of
 *
 * @category Organization
 */
export const createLocalBusinessSchema = (
  options: Omit<LocalBusinessSchema, "@type"> & {
    /**
     * The business type, as `"LocalBusiness"` or one of its more specific types, such as
     * `"CafeOrCoffeeShop"`. Defaults to `"LocalBusiness"`.
     */
    "@type"?: LocalBusinessType;
  },
): LocalBusinessSchema => {
  // Destructure instead of spreading `options` over the default: an explicit
  // `"@type": undefined` would otherwise overwrite it and drop `@type` from the output.
  const { "@type": type, ...rest } = options;
  return { "@type": type || localBusinessType, ...rest };
};
