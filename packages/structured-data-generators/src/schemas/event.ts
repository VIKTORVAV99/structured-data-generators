import type { AggregateOfferSchema } from "./aggregate-offer.js";
import type { AggregateRatingSchema } from "./aggregate-rating.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { LocalBusinessSchema } from "./local-business.js";
import type { OfferSchema } from "./offer.js";
import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";
import type { PlaceSchema } from "./place.js";
import type { PostalAddressSchema } from "./postal-address.js";
import type { ReviewSchema } from "./review.js";
import type { VirtualLocationSchema } from "./virtual-location.js";

const eventType = "Event" as const;

/**
 * The `@type` of an {@link EventSchema}: schema.org's [`Event`](https://schema.org/Event), or one of
 * its more specific types for a kind of event people attend.
 */
export type EventType =
  | "Event"
  | "BusinessEvent"
  | "ChildrensEvent"
  | "ComedyEvent"
  | "ConferenceEvent"
  | "DanceEvent"
  | "EducationEvent"
  | "ExhibitionEvent"
  | "Festival"
  | "FoodEvent"
  | "Hackathon"
  | "LiteraryEvent"
  | "MusicEvent"
  | "PerformingArtsEvent"
  | "SaleEvent"
  | "ScreeningEvent"
  | "SocialEvent"
  | "SportsEvent"
  | "TheaterEvent"
  | "VisualArtsEvent";

/**
 * A schema.org [`EventStatusType`](https://schema.org/EventStatusType) value, as the full URL that an
 * `eventStatus` field takes.
 */
export type EventStatusType =
  `https://schema.org/${"EventCancelled" | "EventMovedOnline" | "EventPostponed" | "EventRescheduled" | "EventScheduled"}`;

/**
 * A schema.org [`EventAttendanceModeEnumeration`](https://schema.org/EventAttendanceModeEnumeration)
 * value, as the full URL that an `eventAttendanceMode` field takes.
 */
export type EventAttendanceModeEnumeration =
  `https://schema.org/${"MixedEventAttendanceMode" | "OfflineEventAttendanceMode" | "OnlineEventAttendanceMode"}`;

/**
 * A schema.org [`Event`](https://schema.org/Event) or one of its more specific types, as built by
 * {@link createEventSchema}.
 */
export interface EventSchema {
  /** The event type. */
  "@type": EventType;
  /**
   * Canonical identifier for the event node, such as `"https://example.com/gig#event"`. Other
   * nodes can reference the event by this `@id`.
   */
  "@id"?: string;
  /** The event's [name](https://schema.org/name). */
  name: string;
  /** What the event is, as its [description](https://schema.org/description). */
  description?: string;
  /** The event's page, as its [URL](https://schema.org/url). */
  url?: string;
  /**
   * One or more [images](https://schema.org/image) of the event, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?: string | ImageObjectSchema | Array<string | ImageObjectSchema>;
  /**
   * When the event [starts](https://schema.org/startDate), as an ISO 8601 date or date-time, such as
   * `"2026-09-18T19:00:00+01:00"`.
   */
  startDate?: string;
  /** When the event [ends](https://schema.org/endDate), as an ISO 8601 date or date-time. */
  endDate?: string;
  /** When [admission starts](https://schema.org/doorTime), as an ISO 8601 date-time or time. */
  doorTime?: string;
  /** How [long](https://schema.org/duration) the event is, as an ISO 8601 duration such as `"PT3H"`. */
  duration?: string;
  /**
   * The [start date the event had before](https://schema.org/previousStartDate) it was rescheduled,
   * postponed or cancelled, as an ISO 8601 date or date-time, or an array of them for an event that
   * moved more than once.
   */
  previousStartDate?: string | string[];
  /**
   * The event's [status](https://schema.org/eventStatus), as the URL of a schema.org
   * [`EventStatusType`](https://schema.org/EventStatusType) member, or an array of them for an event
   * that is, for example, both rescheduled and moved online. Without it, an event counts as scheduled.
   */
  eventStatus?: EventStatusType | EventStatusType[];
  /**
   * Whether people [attend](https://schema.org/eventAttendanceMode) in person, online or both, as the
   * URL of a schema.org
   * [`EventAttendanceModeEnumeration`](https://schema.org/EventAttendanceModeEnumeration) member.
   */
  eventAttendanceMode?: EventAttendanceModeEnumeration;
  /**
   * [Where](https://schema.org/location) the event happens: text, a {@link PlaceSchema}, a
   * {@link LocalBusinessSchema} such as a bar or a stadium, a {@link PostalAddressSchema} or a
   * {@link VirtualLocationSchema}, or an array of them, such as a venue and its livestream.
   */
  location?:
    | string
    | PlaceSchema
    | LocalBusinessSchema
    | PostalAddressSchema
    | VirtualLocationSchema
    | Array<
        string | PlaceSchema | LocalBusinessSchema | PostalAddressSchema | VirtualLocationSchema
      >;
  /** Who [organizes](https://schema.org/organizer) the event: one or more people or organizations. */
  organizer?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /**
   * Who [performs](https://schema.org/performer) at the event, such as a speaker or a band: one or
   * more people or organizations.
   */
  performer?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /** Who [sponsors](https://schema.org/sponsor) the event: one or more people or organizations. */
  sponsor?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /**
   * What it [costs](https://schema.org/offers) to attend, as one or more {@link OfferSchema} nodes,
   * such as one per ticket type, or an {@link AggregateOfferSchema} for a price range.
   */
  offers?: OfferSchema | AggregateOfferSchema | Array<OfferSchema | AggregateOfferSchema>;
  /** The event's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"`. */
  inLanguage?: string | string[];
  /** Whether the event is [free to attend](https://schema.org/isAccessibleForFree). */
  isAccessibleForFree?: boolean;
  /** How many people [can attend](https://schema.org/maximumAttendeeCapacity) in total. */
  maximumAttendeeCapacity?: number;
  /**
   * The event this one is [part of](https://schema.org/superEvent), such as the festival a concert
   * belongs to.
   */
  superEvent?: EventSchema;
  /**
   * One or more events that are [part of this one](https://schema.org/subEvent), such as the talks at
   * a conference.
   */
  subEvent?: EventSchema | EventSchema[];
  /** The event's [average rating](https://schema.org/aggregateRating). */
  aggregateRating?: AggregateRatingSchema;
  /** One or more [reviews](https://schema.org/review) of the event. */
  review?: ReviewSchema | ReviewSchema[];
  /**
   * Pages that [unambiguously identify](https://schema.org/sameAs) the event, such as its Wikidata
   * entry.
   */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`Event`](https://schema.org/Event) node for something that happens at a
 * certain time and place, such as a concert, a conference or a webinar.
 *
 * `@type` defaults to `Event`. Pass a more specific type when one fits: `BusinessEvent`,
 * `ChildrensEvent`, `ComedyEvent`, `ConferenceEvent`, `DanceEvent`, `EducationEvent`,
 * `ExhibitionEvent`, `Festival`, `FoodEvent`, `Hackathon`, `LiteraryEvent`, `MusicEvent`,
 * `PerformingArtsEvent`, `SaleEvent`, `ScreeningEvent`, `SocialEvent`, `SportsEvent`, `TheaterEvent`
 * or `VisualArtsEvent`.
 *
 * @remarks
 * Google's [event](https://developers.google.com/search/docs/appearance/structured-data/event) result
 * needs a `startDate` and a {@link PlaceSchema} with an `address` as `location`. When an event is
 * postponed, it wants the original `startDate` kept until there is a new one.
 *
 * @example
 * ```ts
 * const event = createEventSchema({
 *   "@type": "MusicEvent", // defaults to "Event"
 *   "@id": "https://example.com/concert#event",
 *   name: "Example Quartet live",
 *   description: "An evening of string quartets",
 *   url: "https://example.com/concert",
 *   startDate: "2026-09-18T19:00:00+01:00",
 *   endDate: "2026-09-18T22:00:00+01:00",
 *   eventStatus: "https://schema.org/EventScheduled",
 *   eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
 *   location: [
 *     createPlaceSchema({
 *       name: "Example Hall",
 *       address: createPostalAddressSchema({
 *         streetAddress: "1 Example Street",
 *         addressLocality: "London",
 *         postalCode: "EC1A 1AA",
 *         addressCountry: "GB",
 *       }),
 *     }),
 *     createVirtualLocationSchema({ url: "https://example.com/concert/live" }),
 *   ],
 *   organizer: createOrganizationSchema({ name: "Example Concerts", url: "https://example.com" }),
 *   performer: createOrganizationSchema({ name: "Example Quartet" }),
 *   offers: createOfferSchema({
 *     price: 25,
 *     priceCurrency: "GBP",
 *     availability: "https://schema.org/InStock",
 *     url: "https://example.com/concert/tickets",
 *   }),
 * });
 * ```
 *
 * @see {@link createPlaceSchema} and {@link createVirtualLocationSchema} for where it happens
 * @see {@link createOfferSchema} and {@link createAggregateOfferSchema} for its tickets
 * @see {@link createPersonSchema} and {@link createOrganizationSchema} for its organizers, performers
 * and sponsors
 * @see {@link createAggregateRatingSchema} and {@link createReviewSchema} for its ratings and
 * reviews
 *
 * @category Events
 */
export const createEventSchema = (
  options: Omit<EventSchema, "@type"> & {
    /**
     * The event type, as `"Event"` or one of its more specific types, such as `"MusicEvent"`. Defaults
     * to `"Event"`.
     */
    "@type"?: EventType;
  },
): EventSchema => {
  // Destructure instead of spreading `options` over the default: an explicit
  // `"@type": undefined` would otherwise overwrite it and drop `@type` from the output.
  const { "@type": type, ...rest } = options;
  return { "@type": type || eventType, ...rest };
};
