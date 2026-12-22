import type { NodeRefSchema } from "./node-ref.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

const aggregateRatingType = "AggregateRating" as const;

/**
 * A schema.org [`AggregateRating`](https://schema.org/AggregateRating), as built by
 * {@link createAggregateRatingSchema}.
 */
export interface AggregateRatingSchema {
  "@type": typeof aggregateRatingType;
  /** The aggregate rating's node identifier, such as `"https://example.com/app#rating"`. */
  "@id"?: string;
  /**
   * The [average rating](https://schema.org/ratingValue), such as `4.6`. As text, use `.` as the
   * decimal point.
   */
  ratingValue: number | string;
  /** The [highest value](https://schema.org/bestRating) the rating scale allows, such as `5`. */
  bestRating?: number | string;
  /** The [lowest value](https://schema.org/worstRating) the rating scale allows, such as `1`. */
  worstRating?: number | string;
  /** The total [number of ratings](https://schema.org/ratingCount), such as `8864`. */
  ratingCount?: number;
  /** The total [number of reviews](https://schema.org/reviewCount), such as `120`. */
  reviewCount?: number;
  /**
   * The [item](https://schema.org/itemReviewed) the ratings are for. schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, or a
   * reference to one. Leave it out when the rating is nested in the item.
   */
  itemReviewed?: StructuredDataSchema | NodeRefSchema;
}

/**
 * Builds a schema.org [`AggregateRating`](https://schema.org/AggregateRating), the average of many
 * ratings of one item.
 *
 * @remarks
 * Google's
 * [review snippets](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
 * need at least one of `ratingCount` or `reviewCount`.
 *
 * @example
 * ```ts
 * const aggregateRating = createAggregateRatingSchema({
 *   ratingValue: 4.6,
 *   bestRating: 5,
 *   worstRating: 1,
 *   ratingCount: 8864,
 * });
 * ```
 *
 * @see {@link createProductSchema}, {@link createSoftwareApplicationSchema} and
 * {@link createEventSchema}, which take it as `aggregateRating`
 * @see {@link createReviewSchema} for a single review
 *
 * @category Offers & reviews
 */
export const createAggregateRatingSchema = (
  options: Omit<AggregateRatingSchema, "@type">,
): AggregateRatingSchema => ({ "@type": aggregateRatingType, ...options });
