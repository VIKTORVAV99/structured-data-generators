---
title: Blog and its posts
description: Connect each post to its blog, and the blog to its site.
---

## Three nodes, two links

A post is part of a `Blog`, and the `Blog` is part of the `WebSite`. Both links use schema.org's [`isPartOf`](https://schema.org/isPartOf). Every post needs the same blog and site, so declare them once in a shared module:

```ts
import { createBlogSchema, createWebSiteSchema } from "structured-data-generators";

const website = createWebSiteSchema({
  "@id": "https://example.com/#website",
  name: "Ada Lovelace",
  url: "https://example.com",
});

const blog = createBlogSchema({
  "@id": "https://example.com/#blog",
  name: "Notes on Engines",
  url: "https://example.com/blog",
  isPartOf: website,
});
```

Both carry `name` and `url` next to their `@id`. Consumers such as Google read each page on its own, so on a post's page a bare `createNodeRef` would be an identifier they can't look up. Every page and post takes these nodes as its `isPartOf`, so pass them as they are.

## On a post's page

Pass the blog as the post's `isPartOf`:

```ts
const post = createArticleSchema({
  "@id": "https://example.com/blog/first-post#article",
  headline: "First post",
  datePublished: "2026-07-20T00:00:00.000Z",
  url: "https://example.com/blog/first-post",
  mainEntityOfPage: "https://example.com/blog/first-post",
  isPartOf: blog,
});

const breadcrumbs = createBreadcrumbListSchema([
  { name: "Home", url: "https://example.com" },
  { name: "Blog", url: "https://example.com/blog" },
  { name: "First post" },
]);

toJsonLd([post, breadcrumbs]);
```

The post then names its blog and its site without another page's help:

```json
{
  "@type": "BlogPosting",
  "@id": "https://example.com/blog/first-post#article",
  "headline": "First post",
  "datePublished": "2026-07-20T00:00:00.000Z",
  "url": "https://example.com/blog/first-post",
  "mainEntityOfPage": "https://example.com/blog/first-post",
  "isPartOf": {
    "@type": "Blog",
    "@id": "https://example.com/#blog",
    "name": "Notes on Engines",
    "url": "https://example.com/blog",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "name": "Ada Lovelace",
      "url": "https://example.com"
    }
  }
}
```

The [breadcrumbs](/docs/recipes/breadcrumbs) say something else. `isPartOf` is about what the post belongs to, and a `BreadcrumbList` is about how a visitor navigates to the page. Ship both.

## On the blog's page

In schema.org, a `Blog` is a [`CreativeWork`](https://schema.org/CreativeWork), not a `WebPage`. So `/blog` has two nodes: the blog itself, and the `CollectionPage` that shows it.

```ts
const fullBlog = createBlogSchema({
  "@id": "https://example.com/#blog",
  name: "Notes on Engines",
  description: "Notes on mathematics and computing",
  url: "https://example.com/blog",
  inLanguage: "en",
  isPartOf: website,
  blogPost: [
    createArticleSchema({
      "@id": "https://example.com/blog/first-post#article",
      headline: "First post",
      datePublished: "2026-07-20T00:00:00.000Z",
      url: "https://example.com/blog/first-post",
    }),
  ],
});

const page = createCollectionPageSchema({
  "@id": "https://example.com/blog",
  name: "Blog",
  url: "https://example.com/blog",
  isPartOf: website,
  about: createNodeRef("https://example.com/#blog"),
  mainEntity: createItemListSchema([createNodeRef("https://example.com/blog/first-post#article")]),
});

toJsonLd([page, fullBlog]);
```

The page's `mainEntity` is the list of posts it shows, and its `about` points at the blog. Bare references are enough for both, because the blog and its posts are in the same graph.

## On a tag page

A tag page is part of the blog, and it is about the tag:

```ts
const tagPage = createCollectionPageSchema({
  "@id": "https://example.com/blog/tag/engines",
  name: "Posts about engines",
  url: "https://example.com/blog/tag/engines",
  isPartOf: blog,
  about: createDefinedTermSchema({ name: "Engines" }),
  mainEntity: createItemListSchema(["https://example.com/blog/first-post"]),
});

toJsonLd(tagPage);
```

The posts aren't in this page's graph, so the list has their URLs instead of references.

## Which page gets what

- <strong>One blog, many listings.</strong> The second page of `/blog` and a tag page are each another `CollectionPage`, but there is still one `Blog`.
- <strong>A post is part of the blog, not of a listing.</strong> It moves from one listing page to the next as you publish, and stays in the same blog.
- <strong>List the posts on the blog's page only.</strong> With `blogPost` in the shared `blog` node, every post's page would repeat the whole list.

## When the blog is the main entity

A blog's page doesn't have to be a `CollectionPage`. When its main entity is the blog rather than a list, use a `WebPage`:

```ts
const blogPage = createWebPageSchema({
  "@id": "https://example.com/blog",
  url: "https://example.com/blog",
  mainEntity: fullBlog,
});
```

[`mainEntityOfPage`](https://schema.org/mainEntityOfPage) on the blog says the same from the other side. Leave it out next to a `CollectionPage` whose `mainEntity` is an `ItemList`, or the page claims two main entities.
