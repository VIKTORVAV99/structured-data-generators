import type { ItemAvailability, OfferItemCondition, OfferSchema } from "./offer.js";

const aggregateOfferType = "AggregateOffer" as const;

/**
 * A schema.org [`AggregateOffer`](https://schema.org/AggregateOffer), as built by
 * {@link createAggregateOfferSchema}. It has every {@link OfferSchema} field except `price`, which
 * `lowPrice` and `highPrice` replace.
 */
export interface AggregateOfferSchema extends Omit<OfferSchema, "@type" | "price"> {
  "@type": typeof aggregateOfferType;
  /** The aggregate offer's node identifier, such as `"https://example.com/anvil#offers"`. */
  "@id"?: string;
  /**
   * The [lowest price](https://schema.org/lowPrice) of all the offers, such as `119.99`. As text,
   * use `.` as the decimal point and leave out the currency symbol.
   */
  lowPrice?: number | string;
  /**
   * The [highest price](https://schema.org/highPrice) of all the offers, such as `199.99`, in the
   * same form as `lowPrice`.
   */
  highPrice?: number | string;
  /** The prices' [currency](https://schema.org/priceCurrency) as an ISO 4217 code, such as `"USD"`. */
  priceCurrency?: string;
  /** The [number of offers](https://schema.org/offerCount), such as `5`. */
  offerCount?: number;
  /** The [offers](https://schema.org/offers) themselves, as one or more {@link OfferSchema} nodes. */
  offers?: OfferSchema | OfferSchema[];
  /**
   * The [availability](https://schema.org/availability) the offers share, as the URL of a
   * schema.org [`ItemAvailability`](https://schema.org/ItemAvailability) member, such as
   * `"https://schema.org/InStock"`.
   */
  availability?: ItemAvailability;
  /**
   * The [condition](https://schema.org/itemCondition) the offered items share, as the URL of a
   * schema.org [`OfferItemCondition`](https://schema.org/OfferItemCondition) member, such as
   * `"https://schema.org/NewCondition"`.
   */
  itemCondition?: OfferItemCondition;
  /** The [URL](https://schema.org/url) of the page that lists the offers. */
  url?: string;
  /**
   * When the offers [become valid](https://schema.org/validFrom), as an ISO 8601 date or date-time.
   */
  validFrom?: string;
  /**
   * The date after which the prices are [no longer available](https://schema.org/priceValidUntil),
   * as an ISO 8601 date.
   */
  priceValidUntil?: string;
  /**
   * Who [sells](https://schema.org/seller) what is offered, when all the offers share a seller.
   * Otherwise, set it on each offer.
   */
  seller?: OfferSchema["seller"];
  /**
   * The [category](https://schema.org/category) of the offers, as text or a URL, such as
   * `"Subscription"`.
   */
  category?: string;
}

/**
 * Builds a schema.org [`AggregateOffer`](https://schema.org/AggregateOffer), the price range of
 * several offers for one item, such as the same product sold by different merchants.
 *
 * @example
 * ```ts
 * const offers = createAggregateOfferSchema({
 *   lowPrice: 119.99,
 *   highPrice: 199.99,
 *   priceCurrency: "USD",
 *   offerCount: 2,
 *   offers: [
 *     createOfferSchema({
 *       price: 119.99,
 *       priceCurrency: "USD",
 *       seller: createOrganizationSchema({ name: "Example Corp" }),
 *     }),
 *     createOfferSchema({
 *       price: 199.99,
 *       priceCurrency: "USD",
 *       seller: createOrganizationSchema({ name: "Example Store" }),
 *     }),
 *   ],
 * });
 * ```
 *
 * @see {@link createOfferSchema} for a single offer
 * @see {@link createProductSchema}, {@link createSoftwareApplicationSchema} and
 * {@link createEventSchema}, which take it as `offers`
 *
 * @category Offers & reviews
 */
export const createAggregateOfferSchema = (
  options: Omit<AggregateOfferSchema, "@type">,
): AggregateOfferSchema => ({ "@type": aggregateOfferType, ...options });
