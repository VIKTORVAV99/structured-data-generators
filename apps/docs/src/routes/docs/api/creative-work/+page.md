---
title: Creative work
description: Articles, blog posts, source code repositories, and images.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

What a site publishes: posts and articles, the code behind its projects, and the images that go with them. Articles and source code take a `Person` as `author`, so they connect to the same person node as the rest of the site.

Any node that takes an image, such as an article's `image` or an organization's `logo`, accepts an `ImageObject`.

## Factories

<FactoryList />
