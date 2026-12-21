import type { StructuredDataSchema } from "./schemas/structured-data-schema.js";

const schemaURL = "https://schema.org/";

/**
 * Serializes one node, or an array of nodes as a single `@graph`, into a JSON-LD string that is
 * safe to embed in a `<script type="application/ld+json">` element.
 *
 * The `@context` is always `https://schema.org/`.
 *
 * @param schema - One node, or several nodes to emit as one `@graph`.
 * @returns The JSON-LD string, with `<`, `>`, `&`, U+2028 and U+2029 escaped as `\uXXXX`
 * sequences. It is still valid JSON that parses back to the input.
 *
 * @remarks
 * If the input can't be stringified, for example because of a circular reference, `toJsonLd` logs
 * the error with `console.error` and returns `"{}"`.
 *
 * @example
 * ```ts
 * const json = toJsonLd([
 *   createWebSiteSchema({
 *     "@id": "https://example.com/#website",
 *     name: "Example",
 *     url: "https://example.com",
 *   }),
 *   createPersonSchema({ "@id": "https://example.com/#person", name: "Ada Lovelace" }),
 * ]);
 * ```
 *
 * @see [Multi-node @graph](https://structured-data-generators.com/docs/recipes/graph) for shipping
 * several nodes in one script element
 */
export const toJsonLd = (schema: StructuredDataSchema | StructuredDataSchema[]): string => {
  try {
    const payload = Array.isArray(schema)
      ? { "@context": schemaURL, "@graph": schema }
      : { "@context": schemaURL, ...schema };

    const json = JSON.stringify(payload);

    // Escape characters that can break out of an HTML <script> tag
    return json
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026")
      .replace(/\u2028/g, "\\u2028") // Line separator
      .replace(/\u2029/g, "\\u2029"); // Paragraph separator
  } catch (error) {
    console.error("Failed to stringify JSON-LD schema:", error);
    return "{}"; // Fallback to a safe, empty JSON object
  }
};
