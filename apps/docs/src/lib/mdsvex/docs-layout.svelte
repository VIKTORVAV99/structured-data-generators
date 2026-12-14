<script lang="ts">
  import type { Snippet } from "svelte";
  import { page } from "$app/state";
  import {
    createBreadcrumbListSchema,
    createNodeRef,
    createWebPageSchema,
  } from "structured-data-generators";
  import DocsHead from "#lib/components/DocsHead.svelte";
  import Identifier from "#lib/components/Identifier.svelte";
  import { SITE_NAME, SITE_URL } from "#lib/config.ts";
  import { parentOf } from "#lib/nav.ts";

  let {
    title,
    description,
    identifier = false,
    children,
  }: {
    title: string;
    description: string;
    /** The title is a code identifier, such as a factory's name. */
    identifier?: boolean;
    children?: Snippet;
  } = $props();

  const pathname = $derived(page.url.pathname.replace(/\/$/, ""));
  const pageUrl = $derived(SITE_URL + pathname);
  const parent = $derived(parentOf(pathname));
  const structuredData = $derived([
    createWebPageSchema({
      "@id": pageUrl,
      url: pageUrl,
      isPartOf: createNodeRef(`${SITE_URL}/#website`),
    }),
    // A leaf's category page is a real page, so it becomes the middle crumb. Sidebar
    // sections ("Guide", "API", "Recipes") have no pages, so they never become crumbs:
    // Google requires an item URL on every crumb except the last.
    createBreadcrumbListSchema([
      { name: SITE_NAME, url: SITE_URL },
      ...(parent ? [{ name: parent.title, url: SITE_URL + parent.path }] : []),
      { name: title },
    ]),
  ]);
</script>

<DocsHead title={`${title} · ${SITE_NAME}`} {description} {structuredData} />

<article class="prose">
  <h1>{#if identifier}<Identifier name={title} />{:else}{title}{/if}</h1>
  <p class="-mt-2 mb-8 text-lg text-surface-400">{description}</p>
  {@render children?.()}
</article>
