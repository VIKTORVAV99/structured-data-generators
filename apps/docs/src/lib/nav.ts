import { API_CATEGORIES } from "#lib/api.ts";

export interface NavLink {
  title: string;
  path: string;
  /** Leaf pages under a category page, one per factory, shown indented in the sidebar. */
  children?: NavLink[];
}

export interface NavSection {
  label: string;
  links: NavLink[];
}

export const NAV: NavSection[] = [
  {
    label: "Guide",
    links: [
      { title: "Getting started", path: "/docs/getting-started" },
      { title: "Concepts", path: "/docs/concepts" },
      { title: "Validation", path: "/docs/validation" },
    ],
  },
  {
    label: "API",
    links: [
      { title: "toJsonLd", path: "/docs/api/serialize" },
      // One page per factory, generated from the package's JSDoc by scripts/generate-api.ts.
      ...API_CATEGORIES.map(({ title, path, entries }) => ({
        title,
        path,
        children: entries.map(({ name, path: leaf }) => ({ title: name, path: leaf })),
      })),
    ],
  },
  {
    label: "Recipes",
    links: [
      { title: "SvelteKit", path: "/docs/recipes/sveltekit" },
      { title: "React & Next.js", path: "/docs/recipes/react" },
      { title: "Breadcrumbs", path: "/docs/recipes/breadcrumbs" },
      { title: "Person entity graph", path: "/docs/recipes/person-graph" },
      { title: "Blog and its posts", path: "/docs/recipes/blog" },
      { title: "Multi-node @graph", path: "/docs/recipes/graph" },
    ],
  },
];

const TOP_LINKS: NavLink[] = NAV.flatMap((section) => section.links);

/** Every docs page in sidebar order, each category followed by its leaves. */
export const NAV_PAGES: NavLink[] = TOP_LINKS.flatMap((link) => [link, ...(link.children ?? [])]);

/** The category page a leaf page sits under; undefined for top-level pages. */
export const parentOf = (path: string): NavLink | undefined =>
  TOP_LINKS.find((link) => link.children?.some((child) => child.path === path));
