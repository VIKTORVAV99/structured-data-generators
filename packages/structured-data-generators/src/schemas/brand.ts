import type { ImageObjectSchema } from "./image-object.js";

const brandType = "Brand" as const;

/** A schema.org [`Brand`](https://schema.org/Brand), as built by {@link createBrandSchema}. */
export interface BrandSchema {
  "@type": typeof brandType;
  /**
   * Canonical identifier for the brand node, such as `"https://example.com/#brand"`. Other nodes
   * can reference the brand by this `@id`.
   */
  "@id"?: string;
  /** The brand's [name](https://schema.org/name). */
  name: string;
  /** The brand's website, as its [URL](https://schema.org/url). */
  url?: string;
  /** The brand's [logo](https://schema.org/logo), as an image URL or an {@link ImageObjectSchema}. */
  logo?: string | ImageObjectSchema;
  /** What the brand stands for, as its [description](https://schema.org/description). */
  description?: string;
  /** The brand's [slogan](https://schema.org/slogan) or motto. */
  slogan?: string;
  /**
   * Pages that [unambiguously identify](https://schema.org/sameAs) the brand, such as its Wikidata
   * entry.
   */
  sameAs?: string[];
}

/**
 * Builds a schema.org [`Brand`](https://schema.org/Brand), the name a product or a group of products
 * is sold under.
 *
 * @remarks
 * A brand is a label, not a company. For the company behind it, use
 * {@link createOrganizationSchema}; a product's `brand` takes either.
 *
 * @example
 * ```ts
 * const brand = createBrandSchema({
 *   name: "Example Outdoors",
 *   url: "https://outdoors.example.com",
 *   logo: "https://outdoors.example.com/logo.png",
 *   slogan: "Made for bad weather",
 * });
 * ```
 *
 * @see {@link createProductSchema}, which takes a brand as `brand`
 * @see {@link createImageObjectSchema} for a logo with dimensions
 *
 * @category Products
 */
export const createBrandSchema = (options: Omit<BrandSchema, "@type">): BrandSchema => ({
  "@type": brandType,
  ...options,
});
