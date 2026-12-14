// Build-time only: vite.config.ts highlights the mdsvex pages with it, and scripts/generate-api.ts
// the generated API pages, so code looks the same on both. Don't import it from a component; it
// would ship Shiki to the browser.
import { createHighlighter } from "shiki";

const THEME = "github-dark";
const highlighter = await createHighlighter({
  themes: [THEME],
  langs: ["javascript", "typescript", "tsx", "svelte", "html", "bash", "json"],
});
const loadedLangs = new Set(highlighter.getLoadedLanguages());

/** Code as highlighted HTML. A language that isn't loaded renders as plain text. */
export const highlight = (code: string, lang: string | null | undefined): string =>
  highlighter.codeToHtml(code, {
    lang: lang && loadedLangs.has(lang) ? lang : "text",
    theme: THEME,
  });
