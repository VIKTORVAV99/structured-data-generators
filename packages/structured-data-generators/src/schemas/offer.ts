import type { ArticleSchema } from "./article.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

const offerType = "Offer" as const;

/**
 * A schema.org [`ItemAvailability`](https://schema.org/ItemAvailability) value, as the full URL that
 * an `availability` field takes.
 */
export type ItemAvailability =
  `https://schema.org/${"BackOrder" | "Discontinued" | "InStock" | "InStoreOnly" | "LimitedAvailability" | "MadeToOrder" | "OnlineOnly" | "OutOfStock" | "PreOrder" | "PreSale" | "Reserved" | "SoldOut"}`;

/**
 * A schema.org [`OfferItemCondition`](https://schema.org/OfferItemCondition) value, as the full URL
 * that an `itemCondition` field takes.
 */
export type OfferItemCondition =
  `https://schema.org/${"DamagedCondition" | "NewCondition" | "RefurbishedCondition" | "UsedCondition"}`;

/** A schema.org [`Offer`](https://schema.org/Offer), as built by {@link createOfferSchema}. */
export interface OfferSchema {
  "@type": typeof offerType;
  /** The offer's node identifier, such as `"https://example.com/app#offer"`. */
  "@id"?: string;
  /**
   * The [price](https://schema.org/price), such as `4.99`, or `0` for something free. As text, use
   * `.` as the decimal point and leave out the currency symbol.
   */
  price?: number | string;
  /** The price's [currency](https://schema.org/priceCurrency) as an ISO 4217 code, such as `"USD"`. */
  priceCurrency?: string;
  /**
   * The [availability](https://schema.org/availability) of what is offered, as the URL of a
   * schema.org [`ItemAvailability`](https://schema.org/ItemAvailability) member, such as
   * `"https://schema.org/InStock"`, `"https://schema.org/OutOfStock"` or
   * `"https://schema.org/PreOrder"`.
   */
  availability?: ItemAvailability;
  /**
   * The [condition](https://schema.org/itemCondition) of what is offered, as the URL of a schema.org
   * [`OfferItemCondition`](https://schema.org/OfferItemCondition) member, such as
   * `"https://schema.org/NewCondition"` or `"https://schema.org/UsedCondition"`.
   */
  itemCondition?: OfferItemCondition;
  /** The [URL](https://schema.org/url) of the page where the offer can be taken up. */
  url?: string;
  /**
   * When the offer [becomes valid](https://schema.org/validFrom), as an ISO 8601 date or date-time.
   */
  validFrom?: string;
  /**
   * The date after which the price is [no longer available](https://schema.org/priceValidUntil), as
   * an ISO 8601 date.
   */
  priceValidUntil?: string;
  /** Who [sells](https://schema.org/seller) what is offered: one or more people or organizations. */
  seller?: ArticleSchema["author"];
  /**
   * One or more [categories](https://schema.org/category) of the offer, as text or URLs, such as
   * `"Subscription"`. schema.org's range also has any [`Thing`](https://schema.org/Thing), so it takes
   * any node {@link toJsonLd} serializes, such as a {@link DefinedTermSchema}.
   */
  category?:
    | string
    | StructuredDataSchema
    | NodeRefSchema
    | Array<string | StructuredDataSchema | NodeRefSchema>;
}

/**
 * Builds a schema.org [`Offer`](https://schema.org/Offer), the price and terms something is
 * available on.
 *
 * @example
 * ```ts
 * const offer = createOfferSchema({
 *   price: 4.99,
 *   priceCurrency: "USD",
 *   availability: "https://schema.org/InStock",
 *   url: "https://example.com/pricing",
 *   seller: createOrganizationSchema({ name: "Example Corp" }),
 * });
 * ```
 *
 * @see {@link createAggregateOfferSchema} for the price range of several offers
 * @see {@link createOrganizationSchema} and {@link createPersonSchema} for the seller
 *
 * @category Offers & reviews
 */
export const createOfferSchema = (options: Omit<OfferSchema, "@type">): OfferSchema => ({
  "@type": offerType,
  ...options,
});
