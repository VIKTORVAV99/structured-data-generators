<script lang="ts">
  import DocsLayout from "#lib/mdsvex/docs-layout.svelte";
  import type { PageProps } from "./$types";

  // The HTML comes from the package's own JSDoc, rendered at build time by scripts/generate-api.ts.
  let { data }: PageProps = $props();
  const api = $derived(data.api);
</script>

<DocsLayout title={api.name} description={api.description} identifier>
  {@html api.introHtml}

  <h2>Signature</h2>
  {@html api.signatureHtml}

  {#each api.inputs as input}
    <h2>{input.takesOptions ? "Fields" : "Parameters"}</h2>
    <table class="fields">
      <thead>
        <tr>
          <th>{input.takesOptions ? "Field" : "Parameter"}</th>
          <th>Type</th>
          <th>Required</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {#each input.fields as field (field.name)}
          <tr>
            <td>
              {#if field.href}<a href={field.href}><code>{field.name}</code></a>
              {:else}<code>{field.name}</code>{/if}
            </td>
            <td>{@html field.typeHtml}</td>
            <td>{field.required ? "Required" : "Optional"}</td>
            <td>{@html field.descriptionHtml}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/each}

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
