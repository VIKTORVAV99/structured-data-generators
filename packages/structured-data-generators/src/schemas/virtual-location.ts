const virtualLocationType = "VirtualLocation" as const;

/**
 * A schema.org [`VirtualLocation`](https://schema.org/VirtualLocation), as built by
 * {@link createVirtualLocationSchema}.
 */
export interface VirtualLocationSchema {
  "@type": typeof virtualLocationType;
  /** The virtual location's node identifier, such as `"https://example.com/meetup#stream"`. */
  "@id"?: string;
  /** The virtual location's [name](https://schema.org/name), such as `"Example Meetup livestream"`. */
  name?: string;
  /** The [URL](https://schema.org/url) where people join or watch. */
  url?: string;
  /**
   * What the virtual location is, as its [description](https://schema.org/description), such as how
   * to join.
   */
  description?: string;
}

/**
 * Builds a schema.org [`VirtualLocation`](https://schema.org/VirtualLocation), somewhere online to
 * attend an event, such as a livestream or a video call.
 *
 * @example
 * ```ts
 * const stream = createVirtualLocationSchema({
 *   name: "Example Meetup livestream",
 *   url: "https://example.com/meetup/live",
 * });
 * ```
 *
 * @see {@link createEventSchema}, which takes a virtual location as `location`
 * @see {@link createPlaceSchema} for a physical location
 *
 * @category Events
 */
export const createVirtualLocationSchema = (
  options: Omit<VirtualLocationSchema, "@type">,
): VirtualLocationSchema => ({ "@type": virtualLocationType, ...options });
