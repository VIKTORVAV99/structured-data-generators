const ratingType = "Rating" as const;

/** A schema.org [`Rating`](https://schema.org/Rating), as built by {@link createRatingSchema}. */
export interface RatingSchema {
  "@type": typeof ratingType;
  /** The rating's node identifier, such as `"https://example.com/reviews/1#rating"`. */
  "@id"?: string;
  /**
   * The [rating](https://schema.org/ratingValue) given, such as `4`. As text, use `.` as the decimal
   * point.
   */
  ratingValue: number | string;
  /** The [highest value](https://schema.org/bestRating) the rating scale allows, such as `5`. */
  bestRating?: number | string;
  /** The [lowest value](https://schema.org/worstRating) the rating scale allows, such as `1`. */
  worstRating?: number | string;
}

/**
 * Builds a schema.org [`Rating`](https://schema.org/Rating), the score one review gives.
 *
 * @remarks
 * schema.org defines no default scale, so set `bestRating` and `worstRating` to say what
 * `ratingValue` is out of. Google's
 * [review snippets](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
 * assume 5 and 1 when they are left out.
 *
 * @example
 * ```ts
 * const rating = createRatingSchema({ ratingValue: 4, bestRating: 5, worstRating: 1 });
 * ```
 *
 * @see {@link createReviewSchema}, which takes a rating as `reviewRating`
 * @see {@link createAggregateRatingSchema} for the average of many ratings
 *
 * @category Offers & reviews
 */
export const createRatingSchema = (options: Omit<RatingSchema, "@type">): RatingSchema => ({
  "@type": ratingType,
  ...options,
});
