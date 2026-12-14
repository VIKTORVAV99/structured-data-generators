<script lang="ts">
  import DocsLayout from "#lib/mdsvex/docs-layout.svelte";
  import type { PageProps } from "./$types";

  // The HTML comes from the package's own JSDoc, rendered at build time by scripts/generate-api.ts.
  let { data }: PageProps = $props();
  const api = $derived(data.api);
</script>

<DocsLayout title={api.name} description={api.description}>
  {@html api.introHtml}

  <h2>Signature</h2>
  {@html api.signatureHtml}

  <h2>{api.fieldsHeading}</h2>
  <table class="fields">
    <thead>
      <tr>
        <th>{api.fieldsHeading === "Fields" ? "Field" : "Parameter"}</th>
        <th>Type</th>
        <th>Required</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      {#each api.fields as field (field.name)}
        <tr>
          <td>
            {#if field.href}<a href={field.href}><code>{field.name}</code></a>
            {:else}<code>{field.name}</code>{/if}
          </td>
          <td>{@html field.typeHtml}</td>
          <td>
            <!-- A phone has no header row to say what "Yes" means; see app.css. -->
            <span class="max-sm:hidden">{field.required ? "Yes" : "No"}</span>
            <span class="sm:hidden">{field.required ? "Required" : "Optional"}</span>
          </td>
          <td>{@html field.descriptionHtml}</td>
        </tr>
      {/each}
    </tbody>
  </table>

  <h2>Example</h2>
  {@html api.exampleHtml}

  <h2>Output</h2>
  <p>
    What the factory returns. <a href="/docs/api/serialize"><code>toJsonLd</code></a> adds
    <code>@context</code> when you serialize it.
  </p>
  {@html api.outputHtml}

  {#if api.remarksHtml}
    <h2>Notes</h2>
    {@html api.remarksHtml}
  {/if}

  {#if api.seeHtml}
    <h2>Related</h2>
    {@html api.seeHtml}
  {/if}
</DocsLayout>
