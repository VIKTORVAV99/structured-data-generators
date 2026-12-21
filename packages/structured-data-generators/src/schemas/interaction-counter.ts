const interactionCounterType = "InteractionCounter" as const;

/**
 * A schema.org [`InteractionCounter`](https://schema.org/InteractionCounter), as built by
 * {@link createInteractionCounterSchema}.
 */
export interface InteractionCounterSchema {
  "@type": typeof interactionCounterType;
  /** The counter's node identifier, such as `"https://example.com/#followers"`. */
  "@id"?: string;
  /**
   * The [kind of interaction](https://schema.org/interactionType) counted, as the URL of a
   * schema.org [`Action`](https://schema.org/Action) type such as
   * `"https://schema.org/FollowAction"`.
   */
  interactionType: string;
  /** The [number of interactions](https://schema.org/userInteractionCount), such as `1200`. */
  userInteractionCount: number;
}

/**
 * Builds a schema.org [`InteractionCounter`](https://schema.org/InteractionCounter), a count of one
 * kind of interaction, such as a person's followers.
 *
 * @remarks
 * `interactionType` names a schema.org [`Action`](https://schema.org/Action) type by URL, such as
 * `https://schema.org/FollowAction` for followers or `https://schema.org/LikeAction` for likes.
 *
 * Put one or more counters in a person's `interactionStatistic`.
 *
 * @example
 * ```ts
 * const followers = createInteractionCounterSchema({
 *   interactionType: "https://schema.org/FollowAction",
 *   userInteractionCount: 1200,
 * });
 * ```
 *
 * @see {@link createPersonSchema}, which takes counters as `interactionStatistic`
 * @see {@link createProfilePageSchema} for the profile page that presents the person
 *
 * @category Person
 */
export const createInteractionCounterSchema = (
  options: Omit<InteractionCounterSchema, "@type">,
): InteractionCounterSchema => ({ "@type": interactionCounterType, ...options });
