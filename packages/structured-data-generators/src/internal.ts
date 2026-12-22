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
