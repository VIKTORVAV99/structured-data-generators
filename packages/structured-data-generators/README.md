# structured-data-generators

Type-safe [schema.org](https://schema.org) structured data factories and safe JSON-LD serialization.

**Docs:** [structured-data-generators.com](https://structured-data-generators.com)

- **Literal-typed factories:** `createPersonSchema(...)["@type"]` is the literal `"Person"`, not `string`, so graphs stay correct at compile time.
- **Script-safe serializer:** `toJsonLd` escapes `<`, `>`, `&`, U+2028, and U+2029, so the output can be embedded in a `<script type="application/ld+json">` tag without breaking out of it.
- **Zero dependencies, ESM-only, framework-agnostic:** plain TypeScript that works in any runtime or framework.

## Install

```sh
npm install structured-data-generators
```

## Quick example

```ts
import { createPersonSchema, toJsonLd } from "structured-data-generators";

const person = createPersonSchema({
  "@id": "https://example.com/#person",
  name: "Ada Lovelace",
  url: "https://example.com",
  jobTitle: "Mathematician",
  sameAs: ["https://en.wikipedia.org/wiki/Ada_Lovelace"],
});

const html = `<script type="application/ld+json">${toJsonLd(person)}</script>`;
```

Pass an array to compose a multi-node `@graph`:

```ts
import { createNodeRef, createWebSiteSchema, toJsonLd } from "structured-data-generators";

const website = createWebSiteSchema({
  "@id": "https://example.com/#website",
  name: "Example",
  url: "https://example.com",
  author: person,
});

toJsonLd([website, person]);
// {"@context":"https://schema.org/","@graph":[...]}

// Reference nodes declared elsewhere instead of repeating them. Every field that takes a node also
// takes a reference:
const ref = createNodeRef("https://example.com/#website");
```

## What's included

Factories for `Person`, `Organization`, `WebSite`, `WebPage`, `Article`/`BlogPosting`/`NewsArticle`, `Blog`, `ProfilePage`, `CollectionPage`, `ItemList`, `BreadcrumbList`, `SoftwareApplication`/`WebApplication`/`MobileApplication`/`VideoGame`, `SoftwareSourceCode`, `Product`, `Brand`, `Offer`, `AggregateOffer`, `Rating`, `AggregateRating`, `Review`, `Event` (and more specific types such as `MusicEvent`), `VirtualLocation`, `ImageObject`, `LocalBusiness` (and more specific types such as `Restaurant` and `Store`), `OpeningHoursSpecification`, `GeoCoordinates`, `Place`, `PostalAddress`, `Country`, `ContactPoint`, `InteractionCounter`, `DefinedTerm`, `EmployeeRole`, and educational organization/credential types. It also exports the `StructuredDataSchema` union of every node, the unions of related nodes that its fields take, such as `AnyOrganizationSchema`, the `ItemAvailability` and `OfferItemCondition` types for an offer's `availability` and `itemCondition`, the `EventType`, `EventStatusType` and `EventAttendanceModeEnumeration` types for an event's `@type`, `eventStatus` and `eventAttendanceMode`, the `LocalBusinessType` and `DayOfWeek` types for a business's `@type` and an opening hours specification's `dayOfWeek`, and the `toJsonLd` serializer.

Factories stamp `@type` and pass your options through verbatim: no hidden defaults, and JSON key order follows your option order (useful when snapshot-testing emitted markup).

## Notes

- `toJsonLd` returns `"{}"` (and logs the error) if the schema cannot be stringified, so a bad node never breaks the page.
- Set `inLanguage`, dates, and other locale-specific fields yourself. The factories add nothing behind your back.

## Versioning

The package is still 0.x. Two things to know before you update:

- **Output:** existing calls keep emitting the same bytes, unless a release note says otherwise.
- **Types:** a minor release can add schema types, members of the `@type` lists and `Any…Schema` unions, and optional fields. If your code switches on `@type`, keep a `default`.

The [release notes](https://github.com/VIKTORVAV99/structured-data-generators/releases) are the changelog.

## Author

Made by [Viktor Andersson](https://viktor.andersson.tech).

## License

[MIT](./LICENSE)
