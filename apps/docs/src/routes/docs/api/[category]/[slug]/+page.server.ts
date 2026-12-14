import { error } from "@sveltejs/kit";

import type { ApiPage } from "#lib/api.ts";

import generated from "#lib/generated/api-pages.json";

import type { EntryGenerator, PageServerLoad } from "./$types";

// One page per factory, generated from the package's JSDoc by scripts/generate-api.ts.
const API_PAGES: ApiPage[] = generated;

export const entries: EntryGenerator = () =>
  API_PAGES.map(({ path }) => {
    const [category = "", slug = ""] = path.split("/").slice(-2);
    return { category, slug };
  });

export const load: PageServerLoad = ({ params }) => {
  const api = API_PAGES.find(({ path }) => path === `/docs/api/${params.category}/${params.slug}`);
  if (!api) error(404, "Not found");
  return { api };
};
