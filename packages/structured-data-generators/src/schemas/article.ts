import type { DefinedTermSchema } from "./defined-term.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { PersonSchema } from "./person.js";
import type { AnyOrganizationSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const blogPostingType = "BlogPosting" as const;

/**
 * A schema.org [`Article`](https://schema.org/Article),
 * [`BlogPosting`](https://schema.org/BlogPosting) or
 * [`NewsArticle`](https://schema.org/NewsArticle), as built by {@link createArticleSchema}.
 */
export interface ArticleSchema {
  /** The article type. */
  "@type": "Article" | "BlogPosting" | "NewsArticle";
  /**
   * Canonical identifier for the article node, such as `"https://example.com/blog/post#article"`.
   * Other nodes can reference the article by this `@id`.
   */
  "@id"?: string;
  /** The article's title. */
  headline: string;
  /** A one-sentence summary. */
  description?: string;
  /** The article's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"`. */
  inLanguage?: string | string[];
  /**
   * One or more [images](https://schema.org/image) for the article, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?:
    | string
    | ImageObjectSchema
    | NodeRefSchema
    | Array<string | ImageObjectSchema | NodeRefSchema>;
  /**
   * When the article was first published, as an ISO 8601 date-time such as
   * `"2026-03-15T21:07:31+01:00"`.
   */
  datePublished: string;
  /** When the article last changed, as an ISO 8601 date-time. */
  dateModified?: string;
  /** Who [wrote](https://schema.org/author) the article: one or more people or organizations. */
  author?:
    | PersonSchema
    | AnyOrganizationSchema
    | NodeRefSchema
    | Array<PersonSchema | AnyOrganizationSchema | NodeRefSchema>;
  /** Who [publishes](https://schema.org/publisher) the article: one or more people or organizations. */
  publisher?: ArticleSchema["author"];
  /**
   * The page the article is the [main entity of](https://schema.org/mainEntityOfPage), usually as
   * its URL or a {@link WebPageSchema}. Like `isPartOf`, it takes any creative work, a reference to
   * one, a URL, or an array of them.
   */
  mainEntityOfPage?: WebPageSchema["isPartOf"];
  /**
   * What the article is [part of](https://schema.org/isPartOf), such as its {@link BlogSchema}, its
   * {@link WebSiteSchema} or the {@link CollectionPageSchema} it sits under. It takes any creative
   * work, a reference to one, a URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the article is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the article [mentions](https://schema.org/mentions) but isn't necessarily about. Like
   * `about`, it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
  /** The number of words in the article body. */
  wordCount?: number;
  /** The estimated reading time as an ISO 8601 duration, such as `"PT7M"`. */
  timeRequired?: string;
  /**
   * One or more [keywords](https://schema.org/keywords) or tags for the article, as text, URLs or
   * {@link DefinedTermSchema} nodes.
   */
  keywords?:
    | string
    | DefinedTermSchema
    | NodeRefSchema
    | Array<string | DefinedTermSchema | NodeRefSchema>;
  /** The article's full text. */
  articleBody?: string;
  /** The article's canonical URL. */
  url?: string;
}

/**
 * Builds a schema.org [`BlogPosting`](https://schema.org/BlogPosting),
 * [`Article`](https://schema.org/Article) or [`NewsArticle`](https://schema.org/NewsArticle) node
 * for a post or an article.
 *
 * `@type` defaults to `BlogPosting`. Pass it to pick another article type.
 *
 * @remarks
 * Pick the type with `@type`:
 *
 * ```ts
 * createArticleSchema({ "@type": "NewsArticle", headline: "...", datePublished: "..." });
 * ```
 *
 * Dates are ISO 8601 strings, and the factory does no date math. `timeRequired` is an ISO 8601
 * duration, such as `PT9M`.
 *
 * `author` and `publisher` take a full node, or a slim one when the full node lives on another page:
 * call its factory with just an `@id`, a `name` and a `url`. The same goes for the blog or site in
 * `isPartOf`. For a node in the same graph, {@link createNodeRef} is enough.
 *
 * @example
 * ```ts
 * const post = createArticleSchema({
 *   inLanguage: "en",
 *   headline: "Post title",
 *   description: "One-sentence summary",
 *   datePublished: "2026-07-20T00:00:00.000Z",
 *   dateModified: "2026-07-22T00:00:00.000Z",
 *   author: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 *   url: "https://example.com/blog/post-title",
 *   mainEntityOfPage: createWebPageSchema({ "@id": "https://example.com/blog/post-title" }),
 *   isPartOf: createBlogSchema({
 *     "@id": "https://example.com/#blog",
 *     name: "Notes on Engines",
 *     url: "https://example.com/blog",
 *   }),
 *   about: createDefinedTermSchema({ name: "Structured data" }),
 *   mentions: createOrganizationSchema({ name: "Schema.org", url: "https://schema.org" }),
 *   keywords: ["typescript", "seo"],
 *   wordCount: 1713,
 *   timeRequired: "PT9M", // ISO 8601 duration
 * });
 * ```
 *
 * @see {@link createPersonSchema} for the author
 * @see {@link createWebPageSchema} for the page the article is the main entity of
 * @see {@link createImageObjectSchema} for an image with dimensions, a caption and license details
 * @see [Person entity graph](https://structured-data-generators.com/docs/recipes/person-graph) for
 * referencing one author node from every post
 * @see [Blog and its posts](https://structured-data-generators.com/docs/recipes/blog) for how a post,
 * its blog and the site fit together
 *
 * @category Creative work
 */
export const createArticleSchema = (
  options: Omit<ArticleSchema, "@type"> & {
    /** The article type. Defaults to `"BlogPosting"`. */
    "@type"?: "Article" | "BlogPosting" | "NewsArticle";
  },
): ArticleSchema => {
  // Destructure instead of spreading `options` over the default: an explicit
  // `"@type": undefined` would otherwise overwrite it and drop `@type` from the output.
  const { "@type": type, ...rest } = options;
  return { "@type": type || blogPostingType, ...rest };
};
