---
title: Creative work
description: Articles, blogs and their posts, software applications, source code repositories, and images.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

What a site publishes: articles, blogs and their posts, apps, the code behind its projects, and the images that go with them. Articles, blogs, apps, and source code take people and organizations as `author`, so they connect to the same nodes as the rest of the site.

A `Blog` is the blog as a whole. A post points at it through `isPartOf`, and the blog points at its site the same way. [Blog and its posts](/docs/recipes/blog) shows how the post, the blog, the site, and their pages fit together.

Any node that takes an image, such as an article's `image` or an organization's `logo`, accepts an `ImageObject`.

A `SoftwareApplication` describes an app people use, and `WebApplication`, `MobileApplication`, and `VideoGame` are its more specific types. Its price, ratings, and reviews come from the [Offers & reviews](/docs/api/offers-reviews) factories.

## Factories

<FactoryList />
