export const prerender = true;

import { SITE_URL } from "#lib/config.ts";
import { NAV_PAGES } from "#lib/nav.ts";

// The home page plus every page in the docs sidebar, leaves included. trailingSlash
// is "never", so these match the canonical URLs DocsHead emits.
const paths = ["", ...NAV_PAGES.map((link) => link.path)];

const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>
`;

export const GET = () =>
  new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
