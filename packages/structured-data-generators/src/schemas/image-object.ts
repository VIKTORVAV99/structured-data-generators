import type { ArticleSchema } from "./article.js";
import type { WebPageSchema } from "./web-page.js";

const imageObjectType = "ImageObject" as const;

/**
 * A schema.org [`ImageObject`](https://schema.org/ImageObject), as built by
 * {@link createImageObjectSchema}.
 */
export interface ImageObjectSchema {
  "@type": typeof imageObjectType;
  /**
   * Canonical identifier for the image node, such as `"https://example.com/post#primaryimage"`.
   * Other nodes can reference the image by this `@id`.
   */
  "@id"?: string;
  /** The [URL of the image file](https://schema.org/contentUrl) itself. */
  contentUrl: string;
  /** The image's [URL](https://schema.org/url), often the same as `contentUrl`. */
  url?: string;
  /**
   * The image's [width](https://schema.org/width), as a number of pixels such as `1200`, or as a
   * distance such as `"1200 px"`.
   */
  width?: number | string;
  /**
   * The image's [height](https://schema.org/height), as a number of pixels such as `675`, or as a
   * distance such as `"675 px"`.
   */
  height?: number | string;
  /** The image's [caption](https://schema.org/caption). */
  caption?: string;
  /**
   * A [description](https://schema.org/description) of what the image shows, such as its alt text.
   */
  description?: string;
  /** Who [created](https://schema.org/creator) the image: one or more people or organizations. */
  creator?: ArticleSchema["author"];
  /**
   * The [credit](https://schema.org/creditText) to show when the image is used, such as
   * `"Photo: Ada Lovelace"`.
   */
  creditText?: string;
  /** The image's [copyright notice](https://schema.org/copyrightNotice). */
  copyrightNotice?: string;
  /**
   * The [license](https://schema.org/license) the image is available under, usually as its URL.
   * schema.org's range is a URL or any [`CreativeWork`](https://schema.org/CreativeWork), so it
   * also takes any creative work, a reference to one, or an array of them.
   */
  license?: WebPageSchema["isPartOf"];
  /**
   * A [page that explains how to license](https://schema.org/acquireLicensePage) the image, usually
   * as its URL. Like `license`, it also takes any creative work, a reference to one, or an array of
   * them.
   */
  acquireLicensePage?: WebPageSchema["isPartOf"];
  /**
   * What the image is [part of](https://schema.org/isPartOf), such as the {@link ArticleSchema} or
   * the {@link WebPageSchema} it illustrates. It takes any creative work, a reference to one, a
   * URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the image is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the image [mentions](https://schema.org/mentions) but isn't necessarily about. Like
   * `about`, it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
}

/**
 * Builds a schema.org [`ImageObject`](https://schema.org/ImageObject) for an image file, with its
 * dimensions, caption, creator and license.
 *
 * @remarks
 * Unlike `description`, `caption` is the text that goes with the image on the page.
 *
 * Google's
 * [image license metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata)
 * reads the creator and license fields, and needs at least one of `creator`, `creditText`,
 * `copyrightNotice` or `license` next to `contentUrl`.
 *
 * @example
 * ```ts
 * const image = createImageObjectSchema({
 *   "@id": "https://example.com/blog/engine#primaryimage",
 *   contentUrl: "https://example.com/images/engine.jpg",
 *   width: 1200,
 *   height: 675,
 *   caption: "The Analytical Engine",
 *   description: "A brass machine with columns of numbered wheels",
 *   creator: createPersonSchema({ name: "Ada Lovelace" }),
 *   creditText: "Photo: Ada Lovelace",
 *   copyrightNotice: "Copyright 2026 Ada Lovelace",
 *   license: "https://creativecommons.org/licenses/by/4.0/",
 *   acquireLicensePage: "https://example.com/licensing",
 * });
 * ```
 *
 * @category Creative work
 */
export const createImageObjectSchema = (
  options: Omit<ImageObjectSchema, "@type">,
): ImageObjectSchema => ({ "@type": imageObjectType, ...options });
