import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { mdsvex } from "mdsvex";
import { createHighlighter } from "shiki";
import { defineConfig } from "vite";

const shikiHighlighter = await createHighlighter({
  themes: ["github-dark"],
  langs: ["javascript", "typescript", "tsx", "svelte", "html", "bash", "json"],
});
const loadedLangs = new Set(shikiHighlighter.getLoadedLanguages());

export default defineConfig({
  plugins: [
    tailwindcss(),
    mdsvex({
      extensions: [".md"],
      smart_punctuation: { quotes: true, ellipses: true, dashes: true },
      templates: { default: new URL("./src/lib/mdsvex/docs-layout.svelte", import.meta.url) },
      // mdsvex escapes the returned HTML for Svelte and compiles it as markup. Shiki's
      // <pre tabindex="0"> keeps overflowing code keyboard-scrollable, which Svelte's
      // a11y check doesn't know about.
      highlight: (code, { lang, inline }) =>
        inline
          ? null
          : "<!-- svelte-ignore a11y_no_noninteractive_tabindex -->" +
            shikiHighlighter.codeToHtml(code, {
              lang: loadedLangs.has(lang) ? lang : "text",
              theme: "github-dark",
            }),
    }),
    sveltekit({
      extensions: [".svelte", ".md"],
      preprocess: [vitePreprocess()],
      adapter: adapter(),
      prerender: {
        // Nothing links the 404 page; it must be crawled explicitly to emit 404.html.
        entries: ["*", "/404"],
      },
    }),
  ],
});
