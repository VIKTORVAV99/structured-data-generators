<script lang="ts">
  import Identifier from "#lib/components/Identifier.svelte";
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

  {#if api.valueTypes.length > 0}
    <h2>Allowed values</h2>
    {#each api.valueTypes as type (type.name)}
      <h3 id={type.name}><Identifier name={type.name} /></h3>
      {@html type.descriptionHtml}
      <ul class="values">
        {#each type.values as value (value)}
          <li><code><Identifier name={JSON.stringify(value)} /></code></li>
        {/each}
      </ul>
    {/each}
  {/if}

  {#if api.nodeUnions.length > 0}
    <h2>Node types</h2>
    {#each api.nodeUnions as union (union.name)}
      <h3 id={union.name}><Identifier name={union.name} /></h3>
      {@html union.descriptionHtml}
      <ul class="values">
        {#each union.members as member (member.name)}
          <li><a href={member.path}><code><Identifier name={member.name} /></code></a></li>
        {/each}
      </ul>
    {/each}
  {/if}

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

  {#if api.usedByHtml}
    <h2>Used by</h2>
    {@html api.usedByHtml}
  {/if}

  {#if api.seeHtml}
    <h2>Related</h2>
    {@html api.seeHtml}
  {/if}
</DocsLayout>
