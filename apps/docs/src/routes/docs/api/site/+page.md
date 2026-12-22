---
title: Site & navigation
description: WebSite, WebPage, CollectionPage, ItemList, BreadcrumbList, and node references.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

The structure of a site: the site itself, its pages, its listings, and the trail to each page.

Declare the `WebSite` once, usually on the home page, with an `@id`. Every other page gets a `WebPage` that points back at the site through `isPartOf`, plus a `BreadcrumbList` for its trail, which the page can reference as its `breadcrumb`. Listing pages use a `CollectionPage` whose main entity is usually an `ItemList`. Node references tie the pieces together without repeating any node.

A [`Blog`](/docs/api/creative-work/create-blog-schema) is part of the site too, but it is a creative work rather than a page. The `CollectionPage` at `/blog` is the page that shows it. See [Blog and its posts](/docs/recipes/blog).

## Factories

<FactoryList />
