import type { ArticleSchema } from "./article.js";
import type { CollectionPageSchema } from "./collection-page.js";
import type { DefinedTermSchema } from "./defined-term.js";
import type { ImageObjectSchema } from "./image-object.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { OrganizationSchema } from "./organization.js";
import type { PersonSchema } from "./person.js";
import type { StructuredDataSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const blogType = "Blog" as const;

/** A schema.org [`Blog`](https://schema.org/Blog), as built by {@link createBlogSchema}. */
export interface BlogSchema {
  "@type": typeof blogType;
  /**
   * Canonical identifier for the blog node, such as `"https://example.com/#blog"`. Other nodes can
   * reference the blog by this `@id`.
   */
  "@id"?: string;
  /** The blog's [name](https://schema.org/name). */
  name: string;
  /** What the blog is about, as its [description](https://schema.org/description). */
  description?: string;
  /** The blog's home page, as its [URL](https://schema.org/url). */
  url?: string;
  /**
   * One or more [images](https://schema.org/image) of the blog, such as its cover, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?: string | ImageObjectSchema | Array<string | ImageObjectSchema>;
  /** Who [writes](https://schema.org/author) the blog: one or more people or organizations. */
  author?: PersonSchema | OrganizationSchema | Array<PersonSchema | OrganizationSchema>;
  /** Who [publishes](https://schema.org/publisher) the blog. */
  publisher?: OrganizationSchema | PersonSchema;
  /**
   * One or more [posts](https://schema.org/blogPost) in the blog, as {@link ArticleSchema} nodes or
   * references to them. schema.org expects each one to be a
   * [`BlogPosting`](https://schema.org/BlogPosting), the default `@type` of an article.
   */
  blogPost?: ArticleSchema | NodeRefSchema | Array<ArticleSchema | NodeRefSchema>;
  /** The blog's [languages](https://schema.org/inLanguage) as IETF BCP 47 tags, such as `"en"`. */
  inLanguage?: string | string[];
  /**
   * When the blog was [first published](https://schema.org/datePublished), as an ISO 8601 date or
   * date-time.
   */
  datePublished?: string;
  /**
   * When the blog [last changed](https://schema.org/dateModified), as an ISO 8601 date or date-time.
   */
  dateModified?: string;
  /**
   * What the blog is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: StructuredDataSchema | NodeRefSchema | Array<StructuredDataSchema | NodeRefSchema>;
  /**
   * One or more [keywords](https://schema.org/keywords) for the blog, as text, URLs or
   * {@link DefinedTermSchema} nodes.
   */
  keywords?: string | DefinedTermSchema | Array<string | DefinedTermSchema>;
  /**
   * What the blog is [part of](https://schema.org/isPartOf), usually its site. Like a page's
   * `isPartOf`, it takes a {@link WebSiteSchema} or any other creative work, a reference to one, a
   * URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * The page the blog is the [main entity of](https://schema.org/mainEntityOfPage), as its URL, a
   * {@link WebPageSchema}, a {@link CollectionPageSchema} or a reference to one.
   */
  mainEntityOfPage?: string | WebPageSchema | CollectionPageSchema | NodeRefSchema;
  /**
   * Pages that [unambiguously identify](https://schema.org/sameAs) the blog, such as its Wikidata
   * entry.
   */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`Blog`](https://schema.org/Blog) node for a blog as a whole, with its
 * author, its posts and the site it is part of.
 *
 * @remarks
 * A post's page can name its blog without repeating it: pass a slim blog with just `@id`, `name` and
 * `url` as the post's `isPartOf`. A consumer that reads the page on its own then still knows which
 * blog the post is part of.
 *
 * A `Blog` is a [`CreativeWork`](https://schema.org/CreativeWork), not a
 * [`WebPage`](https://schema.org/WebPage). The page that lists its posts is a separate
 * {@link CollectionPageSchema}, which can point at the blog through `about`.
 *
 * @example
 * ```ts
 * const blog = createBlogSchema({
 *   "@id": "https://example.com/#blog",
 *   name: "Notes on Engines",
 *   description: "Notes on mathematics and computing",
 *   url: "https://example.com/blog",
 *   inLanguage: "en",
 *   author: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 *   isPartOf: createWebSiteSchema({
 *     "@id": "https://example.com/#website",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 *   blogPost: [
 *     createArticleSchema({
 *       "@id": "https://example.com/blog/first-post#article",
 *       headline: "First post",
 *       datePublished: "2026-07-20T00:00:00.000Z",
 *       url: "https://example.com/blog/first-post",
 *     }),
 *     createArticleSchema({
 *       "@id": "https://example.com/blog/second-post#article",
 *       headline: "Second post",
 *       datePublished: "2026-07-27T00:00:00.000Z",
 *       url: "https://example.com/blog/second-post",
 *     }),
 *   ],
 * });
 * ```
 *
 * @see {@link createArticleSchema} for the posts
 * @see {@link createWebSiteSchema} for the site the blog is part of
 * @see {@link createCollectionPageSchema} for the page that lists the posts
 * @see [Blog and its posts](https://structured-data-generators.com/docs/recipes/blog) for how the
 * post, the blog, the site and their pages fit together
 *
 * @category Creative work
 */
export const createBlogSchema = (options: Omit<BlogSchema, "@type">): BlogSchema => ({
  "@type": blogType,
  ...options,
});
