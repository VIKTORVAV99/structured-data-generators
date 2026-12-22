// Generates the API reference from the package's JSDoc: one page per factory, grouped by
// `@category`. TypeDoc reads the comments and the declared types; this script checks the comments are
// complete, type-checks and runs every `@example` against the built package, works out which fields
// take each type, and writes the page data to src/lib/generated/.
// The docs dev, build and check scripts run it first. The root `npm run build` builds the package
// before them; a docs-only build has no package to run the examples against.

import { Marked } from "marked";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  Application,
  type CommentDisplayPart,
  Converter,
  type DeclarationReflection,
  type ParameterReflection,
  Reflection,
  ReflectionKind,
  type SignatureReflection,
  type SomeType,
} from "typedoc";
import ts from "typescript";

import type {
  ApiCategory,
  ApiEntry,
  ApiInput,
  ApiNodeUnion,
  ApiPage,
  ApiValueType,
} from "../src/lib/api.ts";

import { SITE_URL } from "../src/lib/config.ts";
import { highlight } from "../src/lib/highlight.ts";

const DOCS_DIR = fileURLToPath(new URL("..", import.meta.url));
const PACKAGE_DIR = fileURLToPath(
  new URL("../../../packages/structured-data-generators/", import.meta.url),
);
const OUT_DIR = fileURLToPath(new URL("../src/lib/generated/", import.meta.url));

// The examples run against the built package, the way a consumer gets it.
const sdg = await import("structured-data-generators").catch((error: unknown) => {
  console.error(
    `generate-api: can't load the built package: ${String(error).split("\n")[0]}\n` +
      "Build it first: `npm run build` from the repo root builds the package, then the docs.",
  );
  process.exit(1);
});

/** The `docs/api/[category]/[slug]` route serves the generated pages. */
const API_PATH = "/docs/api";

/**
 * Each `@category` has a hand-written overview page at `${API_PATH}/${slug}`, with one page per
 * factory below it. The order here is the sidebar's.
 */
const CATEGORIES = [
  { title: "Site & navigation", slug: "site" },
  { title: "Creative work", slug: "creative-work" },
  { title: "Products", slug: "products" },
  { title: "Events", slug: "events" },
  { title: "Offers & reviews", slug: "offers-reviews" },
  { title: "Person", slug: "person" },
  { title: "Organization", slug: "organization" },
  { title: "Education", slug: "education" },
];

/** Exports documented on a hand-written page instead of a generated one. */
const HAND_WRITTEN: Record<string, string> = { toJsonLd: "/docs/api/serialize" };

/** Property names that are JSON-LD keywords rather than schema.org properties. */
const KEYWORD_SPECS: Record<string, string> = {
  "@id": "https://www.w3.org/TR/json-ld11/#node-identifiers",
  "@type": "https://www.w3.org/TR/json-ld11/#specifying-the-type",
};

const problems: string[] = [];
const fail = (where: string, message: string): void => {
  problems.push(`${where}: ${message}`);
};

// ─── Read the package with TypeDoc ───────────────────────────────────────────────────────────────

const app = await Application.bootstrap({
  entryPoints: [`${PACKAGE_DIR}src/index.ts`],
  tsconfig: `${PACKAGE_DIR}tsconfig.build.json`,
  sort: ["source-order"],
  treatWarningsAsErrors: true,
});
// By default TypeDoc resolves a field's type, which replaces an alias such as `ItemAvailability` with
// its values and orders a union by the package's export order. This reads the type as written.
app.converter.on(Converter.EVENT_BEGIN, (context) => {
  context.convertingTypeNode = true;
});
// `typeof offerType` names a constant the package doesn't export, so it still resolves to its value.
app.converter.on(Converter.EVENT_CREATE_DECLARATION, (context, reflection) => {
  if (reflection.type?.type !== "query") return;
  const symbol = context.getSymbolFromReflection(reflection);
  if (!symbol) return;
  reflection.type = context.converter.convertType(
    context.withScope(reflection),
    context.checker.getTypeOfSymbol(symbol),
  );
});
const project = await app.convert();
if (project) app.validate(project);
if (!project || app.logger.hasErrors() || app.logger.hasWarnings()) {
  console.error("generate-api: TypeDoc reported problems, see above.");
  process.exit(1);
}

const functions = project.getChildrenByKind(ReflectionKind.Function);
const categoryOf = new Map(
  (project.categories ?? []).flatMap((category) =>
    category.children.map((child) => [child.name, category.title] as const),
  ),
);

const slugOf = (name: string): string => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** The route params of each generated page. */
const routeOf = new Map<string, { category: string; slug: string }>();
/** Page path per documented function. */
const pagePath = new Map(Object.entries(HAND_WRITTEN));
for (const fn of functions) {
  if (pagePath.has(fn.name)) continue;
  const category = CATEGORIES.find(({ title }) => title === categoryOf.get(fn.name));
  if (!category) {
    fail(fn.name, `needs @category, one of: ${CATEGORIES.map(({ title }) => title).join(", ")}`);
    continue;
  }
  const route = { category: category.slug, slug: slugOf(fn.name) };
  routeOf.set(fn.name, route);
  pagePath.set(fn.name, `${API_PATH}/${route.category}/${route.slug}`);
}

/**
 * An interface links to the page of the factory that returns it. When several do, the one named after
 * the interface wins, such as `createItemListSchema` for `ItemListSchema`, or else the last one.
 */
const typePath = new Map<string, string>();
for (const fn of functions) {
  const returned = fn.signatures?.[0]?.type;
  const path = pagePath.get(fn.name);
  if (returned?.type !== "reference" || !returned.reflection || !path) continue;
  const { name } = returned.reflection;
  const namesake = pagePath.get(`create${name}`);
  if (namesake && typePath.get(name) === namesake) continue;
  typePath.set(name, path);
}

const hrefOf = (target: Reflection): string | undefined =>
  pagePath.get(target.name) ?? typePath.get(target.name);

// ─── Comments to Markdown and HTML ───────────────────────────────────────────────────────────────

/** Joins TypeDoc comment parts into Markdown, turning `{@link}` tags into site links. */
const toMarkdown = (where: string, parts: readonly CommentDisplayPart[]): string =>
  parts
    .map((part) => {
      if (part.kind !== "inline-tag") return part.text;
      if (typeof part.target === "string") return `[${part.text}](${part.target})`;
      const href = part.target instanceof Reflection ? hrefOf(part.target) : undefined;
      if (!href) fail(where, `{@link ${part.text}} has no docs page to link to`);
      return href ? `[\`${part.text}\`](${href})` : `\`${part.text}\``;
    })
    .join("")
    .trim();

/** Markdown to plain text, for meta descriptions. */
const toPlainText = (markdown: string): string =>
  markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

const marked = new Marked({
  // Links to this site become relative, so the prerender crawler checks them.
  walkTokens: (token) => {
    if (token.type === "link" && token.href.startsWith(`${SITE_URL}/`)) {
      token.href = token.href.slice(SITE_URL.length);
    }
  },
  renderer: { code: ({ text, lang }) => highlight(text, lang) },
});
const toHtml = (markdown: string): string => marked.parse(markdown, { async: false });
const toInlineHtml = (markdown: string): string => marked.parseInline(markdown, { async: false });
/**
 * Inline HTML for a table cell. Code too long for a line of the narrowest description column may wrap
 * between words or before a URL's `#`; shorter code moves to the next line whole.
 */
const toCellHtml = (markdown: string): string =>
  toInlineHtml(markdown).replace(/<code>([^<]*)<\/code>/g, (code, text: string) =>
    text.replace(/&#?\w+;/g, "_").length > 21
      ? code.replace(/(?<=[a-z])(?=[A-Z])|(?<=[\w/])(?=#)/g, "<wbr>")
      : code,
  );

// ─── Types to TypeScript and Markdown ────────────────────────────────────────────────────────────

const propertyName = (name: string): string =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);

/** A property or parameter as TypeScript source, such as `url?: string`. */
const memberSource = (name: string, optional: boolean, type: SomeType | undefined): string =>
  `${name}${optional ? "?" : ""}: ${type ? typeSource(type) : "unknown"}`;

/** A type as TypeScript source, for signatures. */
const typeSource = (type: SomeType): string => {
  switch (type.type) {
    case "reference":
      return type.typeArguments?.length
        ? `${type.name}<${type.typeArguments.map(typeSource).join(", ")}>`
        : type.name;
    case "array": {
      const element = typeSource(type.elementType);
      // Goes by the source, because TypeDoc gives a union it can't resolve as an "unknown" type.
      return / [|&] /.test(element) ? `Array<${element}>` : `${element}[]`;
    }
    case "union":
      return type.types.map(typeSource).join(" | ");
    case "intersection":
      return type.types.map(typeSource).join(" & ");
    case "reflection": {
      const members = (type.declaration.children ?? []).map((member) =>
        memberSource(propertyName(member.name), member.flags.isOptional, member.type),
      );
      return `{ ${members.join("; ")} }`;
    }
    default:
      return type.toString();
  }
};

/** The type a type alias stands for, or undefined for any other reflection. */
const aliasedType = (target: Reflection | undefined): SomeType | undefined =>
  target?.kindOf(ReflectionKind.TypeAlias) ? (target as DeclarationReflection).type : undefined;

/**
 * The values of a type made only of string literals, in declared order, or undefined for any other
 * type.
 */
const literalValues = (type: SomeType): string[] | undefined => {
  switch (type.type) {
    case "literal":
      return typeof type.value === "string" ? [type.value] : undefined;
    case "union": {
      const members = type.types.map(literalValues);
      return members.every((member) => member !== undefined) ? members.flat() : undefined;
    }
    case "templateLiteral":
      return type.tail.reduce<string[] | undefined>(
        (starts, [part, text]) => {
          const values = literalValues(part);
          return values && starts?.flatMap((start) => values.map((value) => start + value + text));
        },
        [type.head],
      );
    case "reference": {
      const aliased = aliasedType(type.reflection);
      return aliased && literalValues(aliased);
    }
    default:
      return undefined;
  }
};

/**
 * The named types made only of string literals, such as `ItemAvailability`. A page lists the values
 * of each one its fields take, and the fields table links the name to that list.
 */
const valueTypes = new Map<Reflection, string[]>();
for (const alias of project.getChildrenByKind(ReflectionKind.TypeAlias)) {
  const values = alias.type && literalValues(alias.type);
  if (values) valueTypes.set(alias, values);
}

/** The exported unions of nodes, and what "Used by" calls a field that takes one. */
const NODE_UNIONS: Record<string, string> = {
  AnyCreativeWorkSchema: "any creative work",
  AnyOrganizationSchema: "any organization",
  AnyPlaceSchema: "any place",
  AnyOfferSchema: "any offer",
  AnyRatingSchema: "any rating",
  AnyContactPointSchema: "any contact point",
  StructuredDataSchema: "any node",
};
const nodeUnions = new Map<Reflection, string>();
for (const [name, label] of Object.entries(NODE_UNIONS)) {
  const union = project
    .getChildrenByKind(ReflectionKind.TypeAlias)
    .find((alias) => alias.name === name);
  if (union) nodeUnions.set(union, label);
  else fail(name, "is not exported, so no page can list the fields that take it");
}

/**
 * Whether a page lists the members of a union of nodes that its fields take. The union of every node
 * is the exception: its list would be the whole reference.
 */
const listsMembers = (type: Reflection): boolean =>
  nodeUnions.has(type) && type.name !== "StructuredDataSchema";

const joinList = (items: string[], word: "and" | "or"): string =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`;

/**
 * A type as Markdown, for the fields table. An interface links to its factory's page, and a type with
 * a list of values or members to that list, further down the same page.
 */
const typeMarkdown = (type: SomeType): string => {
  const code = `\`${typeSource(type)}\``;
  switch (type.type) {
    case "reference":
    case "array": {
      // An array links where its element type does.
      const target = type.type === "array" ? type.elementType : type;
      const named = target.type === "reference" ? target.reflection : undefined;
      const isListed = named && (valueTypes.has(named) || listsMembers(named));
      const href = named && (isListed ? `#${named.name}` : hrefOf(named));
      return href ? `[${code}](${href})` : code;
    }
    case "union": {
      // "A | B | Array<A | B>" reads as "A or B, or an array of either".
      const singles = type.types.filter((member) => member.type !== "array");
      const arrays = type.types.filter((member) => member.type === "array");
      const elements = arrays.flatMap(({ elementType }) =>
        elementType.type === "union" ? elementType.types : [elementType],
      );
      const sameMembers =
        arrays.length === 1 &&
        singles.length > 1 &&
        elements.length === singles.length &&
        elements.every((element) =>
          singles.some((single) => typeSource(single) === typeSource(element)),
        );
      return sameMembers
        ? `${joinList(singles.map(typeMarkdown), "or")}, or an array of ${singles.length === 2 ? "either" : "them"}`
        : joinList(type.types.map(typeMarkdown), "or");
    }
    default:
      return code;
  }
};

// ─── Fields and parameters ───────────────────────────────────────────────────────────────────────

interface Row {
  name: string;
  type?: SomeType;
  optional: boolean;
  /** Whether the field comes from an interface that the options' interface extends. */
  inherited: boolean;
  doc: readonly CommentDisplayPart[] | undefined;
}

/** A field's type, reading `OfferSchema["seller"]` as the type `seller` is declared with. */
const declaredType = (type: SomeType | undefined): SomeType | undefined => {
  if (type?.type !== "indexedAccess") return type;
  const { objectType, indexType } = type;
  if (objectType.type !== "reference" || indexType.type !== "literal") return type;
  const target = objectType.reflection as DeclarationReflection | undefined;
  const field = target?.children?.find(({ name }) => name === indexType.value);
  return field ? declaredType(field.type) : type;
};

/** A row for an options property or a positional parameter. */
const row = (member: DeclarationReflection | ParameterReflection): Row => ({
  name: member.name,
  type: declaredType(member.type),
  optional: member.flags.isOptional,
  inherited: "inheritedFrom" in member && member.inheritedFrom !== undefined,
  doc: member.comment?.summary,
});

/**
 * The properties of an options-bag type such as `Omit<PersonSchema, "@type">`, or undefined when
 * the type isn't one.
 */
const optionsRows = (type: SomeType): Row[] | undefined => {
  switch (type.type) {
    case "reflection":
      return (type.declaration.children ?? []).map(row);
    case "intersection": {
      const parts = type.types.map(optionsRows);
      return parts.every((part) => part !== undefined) ? parts.flat() : undefined;
    }
    case "reference": {
      // `Omit<Interface, Keys>`: the interface's properties, minus the keys.
      const [target, keys] = type.typeArguments ?? [];
      if (type.name !== "Omit" || target?.type !== "reference") return undefined;
      const iface = target.reflection;
      if (!iface?.kindOf(ReflectionKind.Interface)) return undefined;
      const omit = new Set(
        (keys?.type === "union" ? keys.types : keys ? [keys] : [])
          .filter((key) => key.type === "literal")
          .map((key) => String(key.value)),
      );
      return (iface as DeclarationReflection).children
        ?.filter(({ name }) => !omit.has(name))
        .map(row);
    }
    default:
      return undefined;
  }
};

/** JSON-LD keywords first, then the type's own fields, then inherited ones, each in source order. */
const rank = (row: Row): number => (row.name.startsWith("@") ? 0 : row.inherited ? 2 : 1);
const byRank = (a: Row, b: Row): number => rank(a) - rank(b);

/** What one signature takes: an options object's properties, or its positional parameters. */
interface Input {
  takesOptions: boolean;
  rows: Row[];
}

const inputOf = ({ parameters = [] }: SignatureReflection): Input => {
  const [only] = parameters;
  const options = parameters.length === 1 && only?.type ? optionsRows(only.type) : undefined;
  return {
    takesOptions: options !== undefined,
    rows: (options ?? parameters.map(row)).sort(byRank),
  };
};

/** The fields or parameters table of one signature. */
const tableOf = (name: string, { takesOptions, rows }: Input): ApiInput => ({
  takesOptions,
  fields: rows.map((row) => {
    const description = toMarkdown(name, row.doc ?? []);
    if (!description)
      fail(name, `${takesOptions ? "field" : "@param"} ${row.name} needs a doc comment`);
    return {
      name: row.name,
      href: takesOptions
        ? (KEYWORD_SPECS[row.name] ?? `https://schema.org/${row.name}`)
        : undefined,
      typeHtml: toCellHtml(row.type ? typeMarkdown(row.type) : "`unknown`"),
      required: !row.optional,
      descriptionHtml: toCellHtml(description),
    };
  }),
});

// ─── Which fields take which type ────────────────────────────────────────────────────────────────

/**
 * The package's own types that a type takes, on their own, in a union or in an array. An alias counts
 * with the types it stands for, except a union of nodes, which stays one type.
 */
const takenTypes = (type: SomeType | undefined): Reflection[] => {
  switch (type?.type) {
    case "reference": {
      const target = type.reflection;
      if (!target) return [];
      return nodeUnions.has(target) ? [target] : [target, ...takenTypes(aliasedType(target))];
    }
    case "array":
      return takenTypes(type.elementType);
    case "union":
      return type.types.flatMap(takenTypes);
    default:
      return [];
  }
};

/** What each signature of a factory with a generated page takes. */
const inputsOf = new Map(
  functions
    .filter(({ name }) => routeOf.has(name))
    .map((fn) => [fn.name, (fn.signatures ?? []).map(inputOf)] as const),
);

/** For each type, the names of the fields that take it, and the factories that have each field. */
const usersOf = new Map<Reflection, Map<string, Set<string>>>();
for (const [factory, inputs] of inputsOf) {
  for (const { name, type } of inputs.flatMap(({ rows }) => rows)) {
    for (const taken of takenTypes(type)) {
      const users = usersOf.get(taken) ?? new Map<string, Set<string>>();
      usersOf.set(taken, users.set(name, (users.get(name) ?? new Set()).add(factory)));
    }
  }
}

/** Whether a type is a member of a union of nodes, on its own or through a union inside it. */
const isMember = (union: Reflection, type: Reflection): boolean =>
  takenTypes(aliasedType(union)).some(
    (member) => member === type || (nodeUnions.has(member) && isMember(member, type)),
  );

/** The factories of the nodes that schema.org places under `CreativeWork`. */
const creativeWorks = functions
  .filter(({ name, signatures }) => {
    const returned = signatures?.[0]?.type;
    const node = returned?.type === "reference" ? returned.reflection : undefined;
    return (
      routeOf.has(name) &&
      node &&
      [...nodeUnions.keys()].some(
        (union) => union.name === "AnyCreativeWorkSchema" && isMember(union, node),
      )
    );
  })
  .map(({ name }) => name);

/** The given factories as Markdown links, with one phrase for the creative works if all are there. */
const factoriesMarkdown = (factories: Set<string>): string => {
  const all = creativeWorks.every((name) => factories.has(name));
  const named = [...factories]
    .filter((name) => !all || !creativeWorks.includes(name))
    .sort((a, b) => a.localeCompare(b))
    .map((name) => `[\`${name}\`](${pagePath.get(name)})`);
  return [
    ...(all ? ["every [creative work](https://schema.org/CreativeWork)"] : []),
    ...named,
  ].join(", ");
};

/**
 * The fields that take a type, sorted by name, each with the factories that have it, as a Markdown
 * list. Fields that the same factories have share an item.
 */
const usersMarkdown = (type: Reflection): string => {
  const fieldsOf = new Map<string, string[]>();
  for (const [field, factories] of [...(usersOf.get(type) ?? [])].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const users = factoriesMarkdown(factories);
    fieldsOf.set(users, [...(fieldsOf.get(users) ?? []), `\`${field}\``]);
  }
  return [...fieldsOf]
    .map(([users, fields]) => `- ${joinList(fields, "and")}: ${users}`)
    .join("\n");
};

/**
 * The "Used by" section of a type's page: the fields that name the type, then those that take each
 * union of nodes it is in.
 */
const usedByMarkdown = (type: Reflection): string => {
  // A list of the fields that take a reference would name nearly every field. The type tests check
  // that this holds.
  if (type.name === "NodeRefSchema") return "Every field that takes a node also takes a reference.";
  const unions = [...nodeUnions].flatMap(([union, label]) => {
    const users = isMember(union, type) ? usersMarkdown(union) : "";
    return users ? [`Fields that take ${label} also take this one:\n\n${users}`] : [];
  });
  return [usersMarkdown(type), ...unions].filter(Boolean).join("\n\n");
};

/** The types that the given inputs take, in the order the fields name them. */
const typesTakenBy = (inputs: Input[]): Reflection[] => [
  ...new Set(inputs.flatMap(({ rows }) => rows.flatMap(({ type }) => takenTypes(type)))),
];

/** The heading and description of a named type's list. */
const listedType = (type: Reflection): { name: string; descriptionHtml: string } => {
  const description = toMarkdown(type.name, type.comment?.summary ?? []);
  if (!description) fail(type.name, "needs a doc comment");
  return { name: type.name, descriptionHtml: toHtml(description) };
};

/** The values of each named type that the given inputs take. */
const valueTypesOf = (inputs: Input[]): ApiValueType[] =>
  typesTakenBy(inputs).flatMap((type) => {
    const values = valueTypes.get(type);
    return values ? [{ ...listedType(type), values }] : [];
  });

/** The members of each union of nodes that the given inputs take. */
const nodeUnionsOf = (inputs: Input[]): ApiNodeUnion[] =>
  typesTakenBy(inputs)
    .filter(listsMembers)
    .map((union) => {
      const { name, descriptionHtml } = listedType(union);
      const members = takenTypes(aliasedType(union)).map(({ name }) => {
        const path = typePath.get(name) ?? "";
        if (!path) fail(union.name, `its member ${name} has no docs page to link to`);
        return { name, path };
      });
      return { name, descriptionHtml, members };
    });

/** A signature as TypeScript source, broken over lines when it is long. */
const signatureSource = (name: string, signature: SignatureReflection): string => {
  const parameters = (signature.parameters ?? []).map((parameter) =>
    memberSource(parameter.name, parameter.flags.isOptional, parameter.type),
  );
  const returns = signature.type ? typeSource(signature.type) : "void";
  const oneLine = `${name}(${parameters.join(", ")}): ${returns}`;
  return oneLine.length <= 80
    ? oneLine
    : `${name}(\n${parameters.map((parameter) => `  ${parameter},\n`).join("")}): ${returns}`;
};

// ─── Examples ────────────────────────────────────────────────────────────────────────────────────

const EXPORT_NAMES = Object.keys(sdg);
const exampleFile = (name: string): string => `${DOCS_DIR}.api-examples/${name}.ts`;
const exampleSource = (code: string): string =>
  `import { ${EXPORT_NAMES.join(", ")} } from "structured-data-generators";\n${code}\n`;

/** Type-checks every example against the built package's types, as a consumer would. */
const typeCheckExamples = (examples: Map<string, string>): void => {
  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    types: [],
  };
  const files = new Map(
    [...examples].map(([name, code]) => [exampleFile(name), exampleSource(code)]),
  );
  const host = ts.createCompilerHost(options);
  const { getSourceFile, fileExists, readFile } = host;
  host.getSourceFile = (fileName, languageVersion, ...rest) => {
    const text = files.get(fileName);
    return text === undefined
      ? getSourceFile.call(host, fileName, languageVersion, ...rest)
      : ts.createSourceFile(fileName, text, languageVersion);
  };
  host.fileExists = (fileName) => files.has(fileName) || fileExists.call(host, fileName);
  host.readFile = (fileName) => files.get(fileName) ?? readFile.call(host, fileName);
  const program = ts.createProgram([...files.keys()], options, host);
  for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
    const name = diagnostic.file?.fileName.split("/").pop()?.replace(/\.ts$/, "") ?? "example";
    fail(`${name} @example`, ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
  }
};

/** Runs an example against the built package and returns the value of its last top-level const. */
const runExample = (code: string, result: string): unknown => {
  const js = ts.transpileModule(code, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  const exports = sdg as Record<string, unknown>;
  return new Function(...EXPORT_NAMES, `${js}\nreturn ${result};`)(
    ...EXPORT_NAMES.map((name) => exports[name]),
  );
};

// ─── Pages ───────────────────────────────────────────────────────────────────────────────────────

const examples = new Map<string, string>();
const pages: ApiPage[] = [];
const entries: { category: string; entry: ApiEntry }[] = [];

for (const fn of functions) {
  // The page's text comes from the first signature. An overload adds its own signature and table.
  const [signature, ...overloads] = fn.signatures ?? [];
  const comment = signature?.comment ?? fn.comment;
  const path = pagePath.get(fn.name);
  if (!signature || !comment || !path) {
    if (!comment) fail(fn.name, "has no doc comment");
    continue;
  }

  const [lead = "", ...rest] = toMarkdown(fn.name, comment.summary).split(/\n{2,}/);
  // The category page lists it as "createPersonSchema builds a …", lowercasing the first letter.
  if (!/^[A-Z][a-z]/.test(lead))
    fail(fn.name, 'needs a summary that starts with a word, such as "Builds"');

  const exampleMarkdown = toMarkdown(fn.name, comment.getTag("@example")?.content ?? []);
  const exampleCode = /^```(?:ts|typescript)\n([\s\S]*?)\n```$/m.exec(exampleMarkdown)?.[1];
  const resultName = exampleCode && [...exampleCode.matchAll(/^const (\w+) =/gm)].at(-1)?.[1];
  if (!exampleCode || !resultName) {
    fail(
      fn.name,
      "needs an @example with a ```ts block that assigns its result to a top-level const",
    );
    continue;
  }
  examples.set(fn.name, exampleCode);
  const route = routeOf.get(fn.name);
  if (!route) continue; // A hand-written page.

  let output: unknown;
  try {
    output = runExample(exampleCode, resultName);
  } catch (error) {
    fail(`${fn.name} @example`, `throws: ${String(error)}`);
    continue;
  }

  for (const tag of ["@example", "@remarks", "@see"] as const) {
    if (overloads.some((overload) => overload.comment?.getTag(tag)))
      fail(fn.name, `needs its ${tag} on the first signature, the only one the page shows it from`);
  }

  const remarks = toMarkdown(fn.name, comment.getTag("@remarks")?.content ?? []);
  // TypeDoc merges consecutive @see tags into one Markdown list.
  const see = toMarkdown(fn.name, comment.getTag("@see")?.content ?? []);

  const signatures = [signature, ...overloads];
  const inputs = inputsOf.get(fn.name) ?? [];
  const returned = signature.type?.type === "reference" ? signature.type.reflection : undefined;
  const usedBy = returned ? usedByMarkdown(returned) : "";
  pages.push({
    ...route,
    name: fn.name,
    description: toPlainText(lead),
    introHtml: toHtml(rest.join("\n\n")),
    signatureHtml: highlight(
      signatures.map((each) => signatureSource(fn.name, each)).join("\n\n"),
      "typescript",
    ),
    inputs: inputs.map((each) => tableOf(fn.name, each)),
    valueTypes: valueTypesOf(inputs),
    nodeUnions: nodeUnionsOf(inputs),
    exampleHtml: highlight(exampleCode, "typescript"),
    outputHtml: highlight(JSON.stringify(output, null, 2), "json"),
    remarksHtml: remarks ? toHtml(remarks) : "",
    usedByHtml: usedBy ? toHtml(usedBy) : "",
    seeHtml: see ? toHtml(see.startsWith("- ") ? see : `- ${see}`) : "",
  });
  entries.push({
    category: route.category,
    entry: {
      name: fn.name,
      path,
      leadHtml: toInlineHtml(lead.replace(/^[A-Z]/, (c) => c.toLowerCase())),
    },
  });
}

typeCheckExamples(examples);

if (problems.length > 0) {
  console.error(
    `generate-api: the package's JSDoc is incomplete:\n${problems.map((p) => `  ${p}`).join("\n")}`,
  );
  process.exit(1);
}

const categories: ApiCategory[] = CATEGORIES.map(({ title, slug }) => ({
  title,
  path: `${API_PATH}/${slug}`,
  entries: entries
    .filter(({ category }) => category === slug)
    .map(({ entry }) => entry)
    .sort((a, b) => a.name.localeCompare(b.name)),
}));

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}api.json`, `${JSON.stringify({ categories }, null, 2)}\n`);
writeFileSync(`${OUT_DIR}api-pages.json`, `${JSON.stringify(pages)}\n`);
process.stdout.write(
  `generate-api: ${pages.length} factory pages in ${categories.length} categories\n`,
);
