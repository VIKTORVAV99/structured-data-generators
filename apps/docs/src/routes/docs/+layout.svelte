<script lang="ts">
  import type { Snippet } from "svelte";
  import { page } from "$app/state";
  import Identifier from "#lib/components/Identifier.svelte";
  import { NAV, type NavLink } from "#lib/nav.ts";

  let { children }: { children: Snippet } = $props();

  const isActive = (path: string) => page.url.pathname.replace(/\/$/, "") === path;
</script>

{#snippet navLink(link: NavLink, leaf = false)}
  <a
    href={link.path}
    aria-current={isActive(link.path) ? "page" : undefined}
    class="block hover:text-accent {leaf ? 'font-mono text-xs' : ''} {isActive(link.path)
      ? 'text-accent'
      : 'text-surface-300'}"
  >
    {#if leaf}
      <Identifier name={link.title} />
    {:else}
      {link.title}
    {/if}
  </a>
{/snippet}

{#snippet navLinks()}
  {#each NAV as section (section.label)}
    <div class="mb-6">
      <p class="mb-2 font-mono text-xs tracking-widest text-surface-500 uppercase">
        {section.label}
      </p>
      <ul class="space-y-1.5 text-sm">
        {#each section.links as link (link.path)}
          <li>
            {@render navLink(link)}
            {#if link.children}
              <ul class="mt-1.5 mb-3 space-y-1 border-l border-surface-800 pl-3">
                {#each link.children as child (child.path)}
                  <li>{@render navLink(child, true)}</li>
                {/each}
              </ul>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  {/each}
{/snippet}

<div class="gap-10 py-10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)]">
  <details class="mb-8 rounded-lg border border-surface-800 p-4 lg:hidden">
    <summary class="cursor-pointer font-mono text-sm text-surface-300">Menu</summary>
    <nav class="mt-4">{@render navLinks()}</nav>
  </details>

  <aside class="hidden lg:block">
    <nav class="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2">
      {@render navLinks()}
    </nav>
  </aside>

  <div class="min-w-0 max-w-3xl">
    {@render children()}
  </div>
</div>
