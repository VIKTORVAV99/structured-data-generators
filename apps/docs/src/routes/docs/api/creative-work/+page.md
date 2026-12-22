---
title: Creative work
description: Articles, blog posts, software applications, source code repositories, and images.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

What a site publishes: posts and articles, apps, the code behind its projects, and the images that go with them. Articles and source code take a `Person` as `author`, so they connect to the same person node as the rest of the site.

Any node that takes an image, such as an article's `image` or an organization's `logo`, accepts an `ImageObject`.

A `SoftwareApplication` describes an app people use, and `WebApplication`, `MobileApplication`, and `VideoGame` are its more specific types. Its price, ratings, and reviews come from the [Offers & reviews](/docs/api/offers-reviews) factories.

## Factories

<FactoryList />
