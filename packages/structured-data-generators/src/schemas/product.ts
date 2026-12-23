import type { AggregateRatingSchema } from "./aggregate-rating.js";
import type { ArticleSchema } from "./article.js";
import type { BrandSchema } from "./brand.js";
import type { DefinedTermSchema } from "./defined-term.js";
import type { NodeRefSchema } from "./node-ref.js";
import type { OfferSchema } from "./offer.js";
import type { ReviewSchema } from "./review.js";
import type { AnyOfferSchema, AnyOrganizationSchema } from "./structured-data-schema.js";

const productType = "Product" as const;

/** A schema.org [`Product`](https://schema.org/Product), as built by {@link createProductSchema}. */
export interface ProductSchema {
  "@type": typeof productType;
  /**
   * Canonical identifier for the product node, such as `"https://example.com/anvil#product"`. Other
   * nodes can reference the product by this `@id`.
   */
  "@id"?: string;
  /** The product's [name](https://schema.org/name). */
  name: string;
  /** What the product is, as its [description](https://schema.org/description). */
  description?: string;
  /** The product's page, as its [URL](https://schema.org/url). */
  url?: string;
  /**
   * One or more [images](https://schema.org/image) of the product, as URLs or
   * {@link ImageObjectSchema} nodes.
   */
  image?: ArticleSchema["image"];
  /**
   * The product's [brand](https://schema.org/brand), as one or more {@link BrandSchema} nodes, or an
   * {@link OrganizationSchema} when the brand is the company itself.
   */
  brand?:
    | BrandSchema
    | AnyOrganizationSchema
    | NodeRefSchema
    | Array<BrandSchema | AnyOrganizationSchema | NodeRefSchema>;
  /** One or more organizations that [make](https://schema.org/manufacturer) the product. */
  manufacturer?:
    | AnyOrganizationSchema
    | NodeRefSchema
    | Array<AnyOrganizationSchema | NodeRefSchema>;
  /**
   * The product's [stock keeping unit](https://schema.org/sku), the merchant's own identifier for
   * it, such as `"ANV-100"`.
   */
  sku?: string;
  /**
   * The product's [Global Trade Item Number](https://schema.org/gtin), as 8, 12, 13 or 14 digits or
   * a GS1 Digital Link URL.
   */
  gtin?: string;
  /** The [manufacturer's part number](https://schema.org/mpn) for the product. */
  mpn?: string;
  /**
   * Another [product identifier](https://schema.org/productID), with its scheme as a prefix, such as
   * `"isbn:123-456-789"`.
   */
  productID?: string;
  /**
   * The product's [model](https://schema.org/model), as the model's name or number, or the URL of a
   * schema.org [`ProductModel`](https://schema.org/ProductModel).
   */
  model?: string;
  /**
   * One or more [categories](https://schema.org/category) for the product, as text or URLs. Text
   * can show a hierarchy, such as `"Tools > Anvils"`. schema.org's range also has any
   * [`Thing`](https://schema.org/Thing), so it takes any node {@link toJsonLd} serializes, such as
   * a {@link DefinedTermSchema}.
   */
  category?: OfferSchema["category"];
  /** The product's [color](https://schema.org/color) or colors, such as `"Black"`. */
  color?: string | string[];
  /**
   * What the product is [made from](https://schema.org/material), such as `"Steel"`, as text, a URL
   * or a {@link ProductSchema}, or an array of them.
   */
  material?: string | ProductSchema | NodeRefSchema | Array<string | ProductSchema | NodeRefSchema>;
  /**
   * The product's [size](https://schema.org/size), as text such as `"XL"` or `"32Wx34L"`, or a
   * {@link DefinedTermSchema}. An array gives the same size in several systems, such as
   * `["US 10", "EU 44"]`.
   */
  size?:
    | string
    | DefinedTermSchema
    | NodeRefSchema
    | Array<string | DefinedTermSchema | NodeRefSchema>;
  /** When the product was [released](https://schema.org/releaseDate), as an ISO 8601 date. */
  releaseDate?: string;
  /**
   * What the product [costs](https://schema.org/offers), as one or more {@link OfferSchema} nodes, or
   * an {@link AggregateOfferSchema} for a price range.
   */
  offers?: AnyOfferSchema | NodeRefSchema | Array<AnyOfferSchema | NodeRefSchema>;
  /** The product's [average rating](https://schema.org/aggregateRating). */
  aggregateRating?: AggregateRatingSchema | NodeRefSchema;
  /** One or more [reviews](https://schema.org/review) of the product. */
  review?: ReviewSchema | NodeRefSchema | Array<ReviewSchema | NodeRefSchema>;
  /**
   * One or more pages that [unambiguously identify](https://schema.org/sameAs) the product, such as its
   * Wikidata entry.
   */
  sameAs?: string | string[];
}

/**
 * Builds a schema.org [`Product`](https://schema.org/Product) node for something that is sold or
 * offered, with its brand, identifiers, offers and reviews.
 *
 * @remarks
 * Google's
 * [product snippets](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
 * need at least one of `offers`, `aggregateRating` or `review`. Its
 * [merchant listings](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
 * need an `image` and an {@link OfferSchema} with a `priceCurrency` and a `price` above zero, and
 * don't take an {@link AggregateOfferSchema}.
 *
 * @example
 * ```ts
 * const product = createProductSchema({
 *   "@id": "https://example.com/anvil#product",
 *   name: "Example Anvil",
 *   description: "A drop-forged steel anvil",
 *   url: "https://example.com/anvil",
 *   image: "https://example.com/anvil.jpg",
 *   brand: createBrandSchema({ name: "Example Tools" }),
 *   sku: "ANV-100",
 *   mpn: "925872",
 *   category: "Tools > Anvils",
 *   material: "Steel",
 *   offers: createOfferSchema({
 *     price: 119.99,
 *     priceCurrency: "USD",
 *     availability: "https://schema.org/InStock",
 *     itemCondition: "https://schema.org/NewCondition",
 *   }),
 *   aggregateRating: createAggregateRatingSchema({ ratingValue: 4.4, reviewCount: 89 }),
 * });
 * ```
 *
 * @see {@link createBrandSchema} and {@link createOrganizationSchema} for the brand and the
 * manufacturer
 * @see {@link createOfferSchema} and {@link createAggregateOfferSchema} for a price or a price range
 * @see {@link createAggregateRatingSchema} and {@link createReviewSchema} for its ratings and
 * reviews
 * @see {@link createSoftwareApplicationSchema} for an app
 *
 * @category Products
 */
export const createProductSchema = (options: Omit<ProductSchema, "@type">): ProductSchema => ({
  "@type": productType,
  ...options,
});
