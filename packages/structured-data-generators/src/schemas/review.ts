import type { NodeRefSchema } from "./node-ref.js";
import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";
import type { RatingSchema } from "./rating.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";

const reviewType = "Review" as const;

/** A schema.org [`Review`](https://schema.org/Review), as built by {@link createReviewSchema}. */
export interface ReviewSchema {
  "@type": typeof reviewType;
  /** The review's node identifier, such as `"https://example.com/reviews/1#review"`. */
  "@id"?: string;
  /** The review's [title](https://schema.org/name). */
  name?: string;
  /** Who [wrote](https://schema.org/author) the review. */
  author?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /**
   * When the review was [published](https://schema.org/datePublished), as an ISO 8601 date or
   * date-time.
   */
  datePublished?: string;
  /** The review's [text](https://schema.org/reviewBody). */
  reviewBody?: string;
  /** The [rating](https://schema.org/reviewRating) the review gives, as a {@link RatingSchema}. */
  reviewRating?: RatingSchema;
  /**
   * The [item](https://schema.org/itemReviewed) the review is about. Like an
   * {@link AggregateRatingSchema}'s, it takes any node or a reference to one. Leave it out when the
   * review is nested in the item.
   */
  itemReviewed?: StructuredDataSchema | NodeRefSchema;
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
 * @see {@link createProductSchema}, {@link createSoftwareApplicationSchema} and
 * {@link createEventSchema}, which take reviews as `review`
 * @see {@link createAggregateRatingSchema} for the average of many ratings
 *
 * @category Offers & reviews
 */
export const createReviewSchema = (options: Omit<ReviewSchema, "@type">): ReviewSchema => ({
  "@type": reviewType,
  ...options,
});
