import type { AggregateRatingSchema } from "./aggregate-rating.js";
import type { ArticleSchema } from "./article.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { ProductSchema } from "./product.js";
import type { ReviewSchema } from "./review.js";
import type { WebPageSchema } from "./web-page.js";

const softwareApplicationType = "SoftwareApplication" as const;

/**
 * A schema.org [`SoftwareApplication`](https://schema.org/SoftwareApplication),
 * [`WebApplication`](https://schema.org/WebApplication),
 * [`MobileApplication`](https://schema.org/MobileApplication) or
 * [`VideoGame`](https://schema.org/VideoGame), as built by {@link createSoftwareApplicationSchema}.
 */
export interface SoftwareApplicationSchema {
  /** The application type. */
  "@type": "SoftwareApplication" | "WebApplication" | "MobileApplication" | "VideoGame";
  /**
   * Canonical identifier for the app node, such as `"https://example.com/#app"`. Other nodes can
   * reference the app by this `@id`.
   */
  "@id"?: string;
  /** The app's [name](https://schema.org/name). */
  name: string;
  /** What the app does, as its [description](https://schema.org/description). */
  description?: string;
  /** The app's official homepage, as its [URL](https://schema.org/url). */
  url?: string;
  /**
   * One or more [images](https://schema.org/image) of the app, such as its icon, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?: ArticleSchema["image"];
  /**
   * One or more [screenshots](https://schema.org/screenshot) of the app, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  screenshot?: string | ImageObjectSchema | Array<string | ImageObjectSchema>;
  /**
   * The [kind of app](https://schema.org/applicationCategory), as text or a URL, such as
   * `"GameApplication"`.
   */
  applicationCategory?: string;
  /**
   * A [narrower category](https://schema.org/applicationSubCategory) within `applicationCategory`,
   * as text or a URL, such as `"Puzzle"`.
   */
  applicationSubCategory?: string;
  /**
   * The [operating systems](https://schema.org/operatingSystem) the app runs on, such as
   * `"Android"` or `["macOS", "Windows 11"]`.
   */
  operatingSystem?: string | string[];
  /**
   * What the app [needs to run](https://schema.org/softwareRequirements), such as a runtime or a
   * shared library, as text, a URL or a {@link SoftwareApplicationSchema}, or an array of them.
   */
  softwareRequirements?:
    | string
    | SoftwareApplicationSchema
    | Array<string | SoftwareApplicationSchema>;
  /** The app's [features](https://schema.org/featureList), as text or the URL of a list of them. */
  featureList?: string | string[];
  /** The app's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"`. */
  inLanguage?: string | string[];
  /** The app's [version](https://schema.org/softwareVersion), such as `"2.1.0"`. */
  softwareVersion?: string;
  /** What [changed](https://schema.org/releaseNotes) in this version, as text or a URL. */
  releaseNotes?: string;
  /** The URL to [download](https://schema.org/downloadUrl) the app's file from. */
  downloadUrl?: string;
  /**
   * The URL to [install](https://schema.org/installUrl) the app from, such as its app store page,
   * when it differs from `url`.
   */
  installUrl?: string;
  /**
   * When the app was [first published](https://schema.org/datePublished), as an ISO 8601 date or
   * date-time.
   */
  datePublished?: string;
  /**
   * When the app [last changed](https://schema.org/dateModified), as an ISO 8601 date or date-time.
   */
  dateModified?: string;
  /**
   * The app's [license](https://schema.org/license), usually as its URL. It also takes any creative
   * work, a reference to one, or an array of them.
   */
  license?: WebPageSchema["isPartOf"];
  /** Who [made](https://schema.org/author) the app: one or more people or organizations. */
  author?: ArticleSchema["author"];
  /** Who [publishes](https://schema.org/publisher) the app. */
  publisher?: ArticleSchema["publisher"];
  /**
   * What the app [costs](https://schema.org/offers), as one or more {@link OfferSchema} nodes, such
   * as one per plan, or an {@link AggregateOfferSchema} for a price range.
   */
  offers?: ProductSchema["offers"];
  /** The app's [average rating](https://schema.org/aggregateRating). */
  aggregateRating?: AggregateRatingSchema;
  /** One or more [reviews](https://schema.org/review) of the app. */
  review?: ReviewSchema | ReviewSchema[];
  /**
   * Pages that [unambiguously identify](https://schema.org/sameAs) the app, such as its app store
   * or Wikidata entries.
   */
  sameAs?: string[];
  /**
   * What the app is [part of](https://schema.org/isPartOf), such as the suite it belongs to. It takes any
   * creative work, a reference to one, a URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the app is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the app [mentions](https://schema.org/mentions) but isn't necessarily about. Like `about`,
   * it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
}

/**
 * Builds a schema.org [`SoftwareApplication`](https://schema.org/SoftwareApplication) node for an
 * app, with its platforms, offers, ratings and reviews.
 *
 * `@type` defaults to `SoftwareApplication`. Pass
 * [`WebApplication`](https://schema.org/WebApplication) for an app that runs in a browser,
 * [`MobileApplication`](https://schema.org/MobileApplication) for a phone or tablet app, or
 * [`VideoGame`](https://schema.org/VideoGame) for a game.
 *
 * @remarks
 * Google's
 * [software app](https://developers.google.com/search/docs/appearance/structured-data/software-app)
 * rich result needs an `offers` with a `price`, and an `aggregateRating` or a `review`. It takes
 * `applicationCategory` values from its own list, such as `"GameApplication"`, and shows nothing for
 * a node typed only `VideoGame`, which it wants co-typed with another application type. For a game,
 * use another type with `applicationCategory: "GameApplication"`.
 *
 * @example
 * ```ts
 * const app = createSoftwareApplicationSchema({
 *   "@type": "MobileApplication", // defaults to "SoftwareApplication"
 *   "@id": "https://example.com/#app",
 *   name: "Example Notes",
 *   description: "Notes that sync between your devices",
 *   url: "https://example.com",
 *   applicationCategory: "UtilitiesApplication",
 *   operatingSystem: ["Android", "iOS"],
 *   softwareVersion: "2.1.0",
 *   author: createOrganizationSchema({ name: "Example Corp" }),
 *   offers: createOfferSchema({ price: 0, priceCurrency: "USD" }), // free
 *   aggregateRating: createAggregateRatingSchema({ ratingValue: 4.6, ratingCount: 8864 }),
 *   review: createReviewSchema({
 *     author: createPersonSchema({ name: "Ada Lovelace" }),
 *     reviewRating: createRatingSchema({ ratingValue: 5 }),
 *   }),
 * });
 * ```
 *
 * @see {@link createOfferSchema} and {@link createAggregateOfferSchema} for the app's price or price
 * range
 * @see {@link createAggregateRatingSchema} and {@link createReviewSchema} for its ratings and
 * reviews
 * @see {@link createImageObjectSchema} for an image or a screenshot with dimensions and a caption
 * @see {@link createSoftwareSourceCodeSchema} for the app's source code
 *
 * @category Creative work
 */
export const createSoftwareApplicationSchema = (
  options: Omit<SoftwareApplicationSchema, "@type"> & {
    /** The application type. Defaults to `"SoftwareApplication"`. */
    "@type"?: "SoftwareApplication" | "WebApplication" | "MobileApplication" | "VideoGame";
  },
): SoftwareApplicationSchema => {
  // Destructure instead of spreading `options` over the default: an explicit
  // `"@type": undefined` would otherwise overwrite it and drop `@type` from the output.
  const { "@type": type, ...rest } = options;
  return { "@type": type || softwareApplicationType, ...rest };
};
