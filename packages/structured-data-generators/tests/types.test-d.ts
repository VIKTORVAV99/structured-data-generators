// Compile-time assertions, checked by `tsc --noEmit` and never executed
// (the filename does not match the node --test glob).
import {
  createArticleSchema,
  createPersonSchema,
  createWebSiteSchema,
  toJsonLd,
  type StructuredDataSchema,
} from "structured-data-generators";

// Factories preserve the literal @type
export const personType: "Person" = createPersonSchema({ name: "x" })["@type"];
export const articleType: "Article" | "BlogPosting" | "NewsArticle" = createArticleSchema({
  headline: "h",
  datePublished: "d",
})["@type"];

// @ts-expect-error: the factory stamps "@type", so options exclude it
export const stamped = createPersonSchema({ "@type": "Person", name: "x" });

// @ts-expect-error: headline and datePublished are required
export const missingRequired = createArticleSchema({});

// Results are assignable to the serializer's input union
export const graph: StructuredDataSchema[] = [
  createPersonSchema({ name: "x" }),
  createWebSiteSchema({ name: "x", url: "https://example.com" }),
];
export const single: string = toJsonLd(graph[0]);
export const many: string = toJsonLd(graph);

// toJsonLd accepts the output of every node factory, on its own and inside a graph. The factories
// are read off the package's exports, so one added later fails here until its node type joins the
// union. The two reference factories are the exception: what they build goes
// inside another node, and adding it to the union would break the narrowing pinned below.
type Package = typeof import("structured-data-generators");
type ReferenceFactory = "createNodeRef" | "createCollectionPageRefSchema";
type NodeFactory = Exclude<Extract<keyof Package, `create${string}`>, ReferenceFactory>;
declare const anyNode: ReturnType<Package[NodeFactory]>;
export const anyNodeJson: string = toJsonLd(anyNode);
export const anyNodeGraph: string = toJsonLd([anyNode]);

// Every member of the union carries "@type", and each "@type" belongs to one member, so the union
// narrows on it without an `in` check first
export const narrowed = (schema: StructuredDataSchema): string => {
  switch (schema["@type"]) {
    case "Person":
      return schema.name;
    case "CollectionPage":
      return schema.name;
    default:
      return schema["@type"];
  }
};
