<script lang="ts">
  // Long camelCase identifiers such as createEducationalOrganizationSchema may only wrap between
  // words, so they don't overflow a phone screen.
  let { name }: { name: string } = $props();
</script>

{#each name.split(/(?=[A-Z])/) as part, i (i)}{#if i > 0}<wbr />{/if}{part}{/each}
