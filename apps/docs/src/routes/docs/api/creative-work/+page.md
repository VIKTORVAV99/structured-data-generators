---
title: Creative work
description: Articles, blog posts, source code repositories, and images.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

What a site publishes: posts and articles, the code behind its projects, and the images that go with them. Articles and source code take a `Person` as `author`, so they connect to the same person node as the rest of the site.

An `ImageObject` describes an image file with its dimensions, caption, creator, and license. Use it wherever a node takes an image: an article's or a person's `image`, an organization's `logo`, or a page's `primaryImageOfPage`.

## Factories

<FactoryList />
