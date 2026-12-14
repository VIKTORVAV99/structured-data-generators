<script lang="ts">
  import { page } from "$app/state";
  import { API_CATEGORIES } from "#lib/api.ts";

  // The factories of the category page this list sits on, generated from their JSDoc.
  const category = $derived(API_CATEGORIES.find(({ path }) => path === page.url.pathname));
  // "Builds a …" reads as "createXSchema builds a …".
  const lowerFirst = (html: string) => html.replace(/^[A-Z]/, (c) => c.toLowerCase());
</script>

<ul>
  {#each category?.entries ?? [] as entry (entry.path)}
    <li>
      <a href={entry.path}><code>{entry.name}</code></a>
      {@html lowerFirst(entry.leadHtml)}
    </li>
  {/each}
</ul>
