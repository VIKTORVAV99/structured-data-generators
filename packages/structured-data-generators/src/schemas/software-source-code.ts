import type { NodeRefSchema } from "./node-ref.js";
import type { PersonSchema } from "./person.js";
import type { AnyOrganizationSchema } from "./structured-data-schema.js";
import type { WebPageSchema } from "./web-page.js";

const softwareSourceCodeType = "SoftwareSourceCode" as const;

/**
 * A schema.org [`SoftwareSourceCode`](https://schema.org/SoftwareSourceCode), as built by
 * {@link createSoftwareSourceCodeSchema}.
 */
export interface SoftwareSourceCodeSchema {
  "@type": typeof softwareSourceCodeType;
  /**
   * Canonical identifier for the project node, such as `"https://example.com/#software"`. Other
   * nodes and other sites can reference the same project by this `@id`.
   */
  "@id"?: string;
  /** The project's name. */
  name: string;
  /** The project's official homepage. */
  url?: string;
  /** What the project does. */
  description?: string;
  /** The URL of the source repository. */
  codeRepository?: string;
  /** The language or languages the project is written in, such as `["TypeScript", "Svelte"]`. */
  programmingLanguage?: string | string[];
  /** Who wrote the project. */
  author?: PersonSchema | AnyOrganizationSchema | NodeRefSchema;
  /**
   * The project's [license](https://schema.org/license), usually as a URL, such as the repository's
   * LICENSE file. It also takes any creative work, a reference to one, or an array of them.
   */
  license?: WebPageSchema["isPartOf"];
  /** When the project was created, as an ISO 8601 date. */
  dateCreated?: string;
  /** When the project last changed, as an ISO 8601 date. */
  dateModified?: string;
  /**
   * Reference pages that unambiguously identify the project, such as its npm package page or
   * GitHub repository. The official homepage belongs in `url`.
   */
  sameAs?: string[];
  /**
   * What the project is [part of](https://schema.org/isPartOf), such as the larger project it belongs to. It takes any
   * creative work, a reference to one, a URL, or an array of them.
   */
  isPartOf?: WebPageSchema["isPartOf"];
  /**
   * What the project is [about](https://schema.org/about). schema.org's range is any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, a
   * reference to one, or an array of them.
   */
  about?: WebPageSchema["about"];
  /**
   * What the project [mentions](https://schema.org/mentions) but isn't necessarily about. Like `about`,
   * it takes any node, a reference to one, or an array of them.
   */
  mentions?: WebPageSchema["mentions"];
}

/**
 * Builds a schema.org [`SoftwareSourceCode`](https://schema.org/SoftwareSourceCode) node for a
 * code project, with its repository, license and author.
 *
 * It fits project pages and portfolio sites.
 *
 * @remarks
 * `url` is the project's official homepage, `codeRepository` is where the source lives, and
 * `sameAs` lists other pages that identify the project, such as its npm page.
 *
 * Give the node an `@id` when other pages or sites should point at the same project.
 *
 * @example
 * ```ts
 * const repo = createSoftwareSourceCodeSchema({
 *   "@id": "https://example.com/#software",
 *   name: "example-lib",
 *   url: "https://example.com",
 *   description: "A small example library",
 *   codeRepository: "https://github.com/example/example-lib",
 *   programmingLanguage: "TypeScript", // or an array
 *   license: "https://github.com/example/example-lib/blob/main/LICENSE",
 *   author: createPersonSchema({
 *     "@id": "https://example.com/#person",
 *     name: "Ada Lovelace",
 *     url: "https://example.com",
 *   }),
 *   sameAs: [
 *     "https://www.npmjs.com/package/example-lib",
 *     "https://github.com/example/example-lib",
 *   ],
 * });
 * ```
 *
 * @see {@link createPersonSchema} for the author
 * @see {@link createWebSiteSchema} for the project's site
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for
 * shipping it alongside the site's other nodes
 *
 * @category Creative work
 */
export const createSoftwareSourceCodeSchema = (
  options: Omit<SoftwareSourceCodeSchema, "@type">,
): SoftwareSourceCodeSchema => ({ "@type": softwareSourceCodeType, ...options });
