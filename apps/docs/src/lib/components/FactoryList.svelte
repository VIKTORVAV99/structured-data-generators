<script lang="ts">
  import { page } from "$app/state";
  import { API_CATEGORIES } from "#lib/api.ts";

  // The factories of the category page this list sits on, generated from their JSDoc.
  const category = $derived(API_CATEGORIES.find(({ path }) => path === page.url.pathname));
</script>

<ul>
  {#each category?.entries ?? [] as entry (entry.path)}
    <li>
      <a href={entry.path}><code>{entry.name}</code></a>
      {@html entry.leadHtml}
    </li>
  {/each}
</ul>
