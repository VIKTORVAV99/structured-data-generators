export const listItemType = "ListItem" as const;
export const postalAddressType = "PostalAddress" as const;

/**
 * Numbers `entries` from 1 as `ListItem`s. Each one carries `@type` and `position`, then the fields
 * `fieldsOf` returns for its entry.
 */
export const toListItems = <Entry, Fields extends object>(
  entries: Entry[],
  fieldsOf: (entry: Entry) => Fields,
) =>
  entries.map((entry, i) => ({
    "@type": listItemType,
    position: i + 1,
    ...fieldsOf(entry),
  }));

/**
 * `{ "@id": id }` when the options carry an `@id`, and `{}` otherwise. Positional factories spread
 * it right after `@type`, so a call without an `@id` emits exactly the bytes it did before.
 */
export const idOf = (options: { "@id"?: string } | undefined): { "@id"?: string } =>
  options?.["@id"] === undefined ? {} : { "@id": options["@id"] };
