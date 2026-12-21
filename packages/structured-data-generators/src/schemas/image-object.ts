import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";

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
  /** Who [created](https://schema.org/creator) the image: one or more people or organizations. */
  creator?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /**
   * The [credit](https://schema.org/creditText) to show when the image is used, such as
   * `"Photo: Ada Lovelace"`.
   */
  creditText?: string;
  /** The image's [copyright notice](https://schema.org/copyrightNotice). */
  copyrightNotice?: string;
  /** The URL of the [license](https://schema.org/license) the image is available under. */
  license?: string;
  /**
   * The URL of a [page that explains how to license](https://schema.org/acquireLicensePage) the
   * image.
   */
  acquireLicensePage?: string;
}

/**
 * Builds a schema.org [`ImageObject`](https://schema.org/ImageObject) for an image file, with its
 * dimensions, caption, creator and license.
 *
 * Use it wherever a node takes an image: a person's or an article's `image`, an organization's
 * `logo`, or a page's `primaryImageOfPage`.
 *
 * @remarks
 * `contentUrl` is the image file itself and is the one required field. `url` usually repeats it.
 *
 * `creator`, `creditText`, `copyrightNotice`, `license` and `acquireLicensePage` say who made the
 * image and how it may be reused. As an optional note, Google's
 * [image license metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata)
 * reads these fields and needs at least one of `creator`, `creditText`, `copyrightNotice` or
 * `license` next to `contentUrl`.
 *
 * Give the image an `@id` to reference it from other nodes, such as a page's
 * `primaryImageOfPage`.
 *
 * @example
 * ```ts
 * const image = createImageObjectSchema({
 *   "@id": "https://example.com/blog/engine#primaryimage",
 *   contentUrl: "https://example.com/images/engine.jpg",
 *   width: 1200,
 *   height: 675,
 *   caption: "The Analytical Engine",
 *   creator: createPersonSchema({ name: "Ada Lovelace" }),
 *   creditText: "Photo: Ada Lovelace",
 *   copyrightNotice: "Copyright 2026 Ada Lovelace",
 *   license: "https://creativecommons.org/licenses/by/4.0/",
 *   acquireLicensePage: "https://example.com/licensing",
 * });
 * ```
 *
 * @see {@link createArticleSchema} and {@link createPersonSchema}, which take images as `image`
 * @see {@link createOrganizationSchema}, which takes an image as `logo`
 * @see {@link createWebPageSchema}, which takes an image as `primaryImageOfPage`
 *
 * @category Creative work
 */
export const createImageObjectSchema = (
  options: Omit<ImageObjectSchema, "@type">,
): ImageObjectSchema => ({ "@type": imageObjectType, ...options });
