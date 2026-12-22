const definedTermType = "DefinedTerm" as const;

/**
 * A schema.org [`DefinedTerm`](https://schema.org/DefinedTerm), as built by
 * {@link createDefinedTermSchema}.
 */
export interface DefinedTermSchema {
  "@type": typeof definedTermType;
  /** The term's node identifier, such as `"https://example.com/blog/tag/typescript#term"`. */
  "@id"?: string;
  /** The term, such as `"Degree"` or `"TypeScript"`. */
  name: string;
  /** A short code for the term, such as `"BSc"` or `"ts"`. */
  termCode?: string;
}

/**
 * Builds a schema.org [`DefinedTerm`](https://schema.org/DefinedTerm), a named term with an
 * optional code.
 *
 * @example
 * ```ts
 * const term = createDefinedTermSchema({ name: "TypeScript", termCode: "ts" });
 * ```
 *
 * @see {@link createEducationalCredentialSchema}, which takes a term as `credentialCategory`
 * @see {@link createCollectionPageSchema}, which takes a term as `about`, such as a tag page's tag
 * @see {@link createProductSchema}, which takes a term as `size`
 *
 * @category Education
 */
export const createDefinedTermSchema = (
  options: Omit<DefinedTermSchema, "@type">,
): DefinedTermSchema => ({ "@type": definedTermType, ...options });
