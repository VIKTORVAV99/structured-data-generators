import type { AggregateRatingSchema } from "./aggregate-rating.js";
import type { ArticleSchema } from "./article.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { AnyRatingSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const reviewType = "Review" as const;

/** A schema.org [`Review`](https://schema.org/Review), as built by {@link createReviewSchema}. */
export interface ReviewSchema {
  "@type": typeof reviewType;
  /** The review's node identifier, such as `"https://example.com/reviews/1#review"`. */
  "@id"?: string;
  /** The review's [title](https://schema.org/name). */
  name?: string;
  /** Who [wrote](https://schema.org/author) the review. */
  author?: ArticleSchema["author"];
  /**
   * When the review was [published](https://schema.org/datePublished), as an ISO 8601 date or
   * date-time.
   */
  datePublished?: string;
  /** The review's [text](https://schema.org/reviewBody). */
  reviewBody?: string;
  /** The [rating](https://schema.org/reviewRating) the review gives, as a {@link RatingSchema}. */
  reviewRating?: AnyRatingSchema | NodeRefSchema;
  /**
   * The [item](https://schema.org/itemReviewed) the review is about. Like an
   * {@link AggregateRatingSchema}'s, it takes any node or a reference to one. Leave it out when the
   * review is nested in the item.
   */
  itemReviewed?: AggregateRatingSchema["itemReviewed"];
  /**
   * What the review is [part of](https://schema.org/isPartOf), such as the {@link WebPageSchema} it is published on. It takes any
   * creative work, a reference to one, a URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the review is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the review [mentions](https://schema.org/mentions) but isn't necessarily about. Like `about`,
   * it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
}

/**
 * Builds a schema.org [`Review`](https://schema.org/Review) of an item, with its author, text and
 * rating.
 *
 * @remarks
 * A review shipped as its own node can point `itemReviewed` at an item declared elsewhere in the
 * graph with {@link createNodeRef}.
 *
 * @example
 * ```ts
 * const review = createReviewSchema({
 *   author: createPersonSchema({ name: "Ada Lovelace" }),
 *   datePublished: "2026-03-15",
 *   reviewBody: "Does exactly what it says.",
 *   reviewRating: createRatingSchema({ ratingValue: 5, bestRating: 5, worstRating: 1 }),
 *   itemReviewed: createNodeRef("https://example.com/#app"),
 * });
 * ```
 *
 * @see {@link createRatingSchema} for the review's rating
 * @see {@link createAggregateRatingSchema} for the average of many ratings
 *
 * @category Offers & reviews
 */
export const createReviewSchema = (options: Omit<ReviewSchema, "@type">): ReviewSchema => ({
  "@type": reviewType,
  ...options,
});
