// Generates the API reference from the package's JSDoc: one page per factory, grouped by
// `@category`. TypeDoc reads the comments; this script checks they are complete, type-checks and
// runs every `@example` against the built package, and writes the page data to src/lib/generated/.
// The docs dev, build and check scripts run it first. The root `npm run build` builds the package
// before them; a docs-only build has no package to run the examples against.

import { Marked } from "marked";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createHighlighter } from "shiki";
import {
  Application,
  type CommentDisplayPart,
  type DeclarationReflection,
  Reflection,
  ReflectionKind,
  type SomeType,
} from "typedoc";
import ts from "typescript";

import type { ApiCategory, ApiField, ApiPage } from "../src/lib/api.ts";

import { SITE_URL } from "../src/lib/config.ts";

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

/**
 * Each `@category` has a hand-written overview page at its path, with one page per factory below
 * it. The order here is the sidebar's.
 */
const CATEGORIES = [
  { title: "Site & navigation", path: "/docs/api/site" },
  { title: "Creative work", path: "/docs/api/creative-work" },
  { title: "Person", path: "/docs/api/person" },
  { title: "Organization", path: "/docs/api/organization" },
  { title: "Education", path: "/docs/api/education" },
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

/** Page path per documented function. */
const pagePath = new Map(Object.entries(HAND_WRITTEN));
for (const fn of functions) {
  if (pagePath.has(fn.name)) continue;
  const category = CATEGORIES.find(({ title }) => title === categoryOf.get(fn.name));
  if (category) pagePath.set(fn.name, `${category.path}/${slugOf(fn.name)}`);
  else fail(fn.name, `needs @category, one of: ${CATEGORIES.map(({ title }) => title).join(", ")}`);
}

/** An interface links to the page of the factory that returns it. */
const typePath = new Map<string, string>();
for (const fn of functions) {
  const returned = fn.signatures?.[0]?.type;
  const path = pagePath.get(fn.name);
  if (returned?.type === "reference" && returned.reflection && path) {
    typePath.set(returned.reflection.name, path);
  }
}

const hrefOf = (target: Reflection): string | undefined =>
  pagePath.get(target.name) ?? typePath.get(target.name);

// ─── Comments to Markdown and HTML ───────────────────────────────────────────────────────────────

/**
 * Joins TypeDoc comment parts into Markdown, turning `{@link}` tags into site links. Links to this
 * site become relative, so the prerender crawler checks them; URLs inside code stay as written.
 */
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
    .replaceAll(`](${SITE_URL}/`, "](/")
    .trim();

/** Markdown to plain text, for meta descriptions. */
const toPlainText = (markdown: string): string =>
  markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

const SHIKI_THEME = "github-dark"; // Same theme as the mdsvex pages in vite.config.ts.
const highlighter = await createHighlighter({
  themes: [SHIKI_THEME],
  langs: ["typescript", "json"],
});
const highlight = (code: string, lang: string): string =>
  highlighter.codeToHtml(code, {
    lang: highlighter.getLoadedLanguages().includes(lang) ? lang : "text",
    theme: SHIKI_THEME,
  });

const marked = new Marked({
  renderer: { code: ({ text, lang }) => highlight(text, lang ?? "text") },
});
const toHtml = (markdown: string): string => marked.parse(markdown, { async: false });
const toInlineHtml = (markdown: string): string => marked.parseInline(markdown, { async: false });

// ─── Types to TypeScript and Markdown ────────────────────────────────────────────────────────────

const propertyName = (name: string): string =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);

/** A property or parameter as TypeScript source, such as `url?: string`. */
const memberSource = (name: string, optional: boolean, type: SomeType | undefined): string =>
  `${name}${optional ? "?" : ""}: ${type ? typeSource(type) : "unknown"}`;

/** A type as TypeScript source, for signatures. */
const typeSource = (type: SomeType): string => {
  switch (type.type) {
    case "intrinsic":
      return type.name;
    case "literal":
      return typeof type.value === "string" ? JSON.stringify(type.value) : String(type.value);
    case "reference":
      return type.typeArguments?.length
        ? `${type.name}<${type.typeArguments.map(typeSource).join(", ")}>`
        : type.name;
    case "array": {
      const element = typeSource(type.elementType);
      return ["union", "intersection"].includes(type.elementType.type)
        ? `Array<${element}>`
        : `${element}[]`;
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

const orList = (items: string[]): string =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} or ${items.at(-1)}`;

/** A type as Markdown, linking each interface to its factory's page, for the fields table. */
const typeMarkdown = (type: SomeType): string => {
  const code = `\`${typeSource(type)}\``;
  switch (type.type) {
    case "reference": {
      const href = type.reflection && typePath.get(type.reflection.name);
      return href ? `[${code}](${href})` : code;
    }
    case "array": {
      const element = type.elementType;
      const href =
        element.type === "reference" && element.reflection && typePath.get(element.reflection.name);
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
        ? `${orList(singles.map(typeMarkdown))}, or an array of ${singles.length === 2 ? "either" : "them"}`
        : orList(type.types.map(typeMarkdown));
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
  doc: readonly CommentDisplayPart[] | undefined;
}

/**
 * The properties of an options-bag type such as `Omit<PersonSchema, "@type">`, or undefined when
 * the type isn't one. A property without its own comment falls back to the omitted interface's.
 */
const optionsRows = (type: SomeType, base?: DeclarationReflection): Row[] | undefined => {
  const row = (member: DeclarationReflection): Row => ({
    name: member.name,
    type: member.type,
    optional: member.flags.isOptional,
    doc: (member.comment ?? base?.getChildByName(member.name)?.comment)?.summary,
  });
  switch (type.type) {
    case "reflection":
      return (type.declaration.children ?? []).map(row);
    case "intersection": {
      const omitted = type.types.find((part) => part.type === "reference" && part.name === "Omit");
      const omittedBase =
        omitted?.type === "reference" ? omittedInterface(omitted.typeArguments) : undefined;
      const parts = type.types.map((part) => optionsRows(part, omittedBase ?? base));
      return parts.every((part) => part !== undefined) ? parts.flat() : undefined;
    }
    case "reference": {
      if (type.name !== "Omit") return undefined;
      const iface = omittedInterface(type.typeArguments);
      const keys = type.typeArguments?.[1];
      const omit = new Set(
        (keys?.type === "union" ? keys.types : keys ? [keys] : [])
          .filter((key) => key.type === "literal")
          .map((key) => String(key.value)),
      );
      return iface?.children?.filter(({ name }) => !omit.has(name)).map(row);
    }
    default:
      return undefined;
  }
};

/** The interface in `Omit<Interface, Keys>`. */
const omittedInterface = (
  typeArguments: SomeType[] | undefined,
): DeclarationReflection | undefined => {
  const target = typeArguments?.[0];
  return target?.type === "reference" && target.reflection?.kindOf(ReflectionKind.Interface)
    ? (target.reflection as DeclarationReflection)
    : undefined;
};

/** JSON-LD keywords first, then source order. */
const byKeywordFirst = (a: Row, b: Row): number =>
  Number(!a.name.startsWith("@")) - Number(!b.name.startsWith("@"));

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

for (const fn of functions) {
  const signature = fn.signatures?.[0];
  const comment = signature?.comment ?? fn.comment;
  const path = pagePath.get(fn.name);
  if (!signature || !comment || !path) {
    if (!comment) fail(fn.name, "has no doc comment");
    continue;
  }

  const [lead = "", ...rest] = toMarkdown(fn.name, comment.summary).split(/\n{2,}/);
  if (!lead) fail(fn.name, "needs a summary");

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
  if (fn.name in HAND_WRITTEN) continue;

  let output: unknown;
  try {
    output = runExample(exampleCode, resultName);
  } catch (error) {
    fail(`${fn.name} @example`, `throws: ${String(error)}`);
    continue;
  }

  const [only] = signature.parameters ?? [];
  const options =
    signature.parameters?.length === 1 && only?.type ? optionsRows(only.type) : undefined;
  const rows: Row[] =
    options ??
    (signature.parameters ?? []).map((parameter) => ({
      name: parameter.name,
      type: parameter.type,
      optional: parameter.flags.isOptional,
      doc: parameter.comment?.summary,
    }));
  const fields: ApiField[] = rows.sort(byKeywordFirst).map((row) => {
    const description = toMarkdown(fn.name, row.doc ?? []);
    if (!description)
      fail(fn.name, `${options ? "field" : "@param"} ${row.name} needs a doc comment`);
    return {
      name: row.name,
      href: options ? (KEYWORD_SPECS[row.name] ?? `https://schema.org/${row.name}`) : undefined,
      typeHtml: toInlineHtml(row.type ? typeMarkdown(row.type) : "`unknown`"),
      required: !row.optional,
      descriptionHtml: toInlineHtml(description),
    };
  });

  const parameters = (signature.parameters ?? []).map((parameter) =>
    memberSource(parameter.name, parameter.flags.isOptional, parameter.type),
  );
  const returns = signature.type ? typeSource(signature.type) : "void";
  const oneLine = `${fn.name}(${parameters.join(", ")}): ${returns}`;
  const signatureSource =
    oneLine.length <= 80
      ? oneLine
      : `${fn.name}(\n${parameters.map((parameter) => `  ${parameter},\n`).join("")}): ${returns}`;

  const remarks = toMarkdown(fn.name, comment.getTag("@remarks")?.content ?? []);
  // TypeDoc merges consecutive @see tags into one Markdown list.
  const see = toMarkdown(fn.name, comment.getTag("@see")?.content ?? []);

  pages.push({
    name: fn.name,
    path,
    description: toPlainText(lead),
    leadHtml: toInlineHtml(lead),
    introHtml: toHtml(rest.join("\n\n")),
    signatureHtml: highlight(signatureSource, "typescript"),
    fieldsHeading: options ? "Fields" : "Parameters",
    fields,
    exampleHtml: highlight(exampleCode, "typescript"),
    outputHtml: highlight(JSON.stringify(output, null, 2), "json"),
    remarksHtml: remarks ? toHtml(remarks) : "",
    seeHtml: see ? toHtml(see.startsWith("- ") ? see : `- ${see}`) : "",
  });
}

typeCheckExamples(examples);

if (problems.length > 0) {
  console.error(
    `generate-api: the package's JSDoc is incomplete:\n${problems.map((p) => `  ${p}`).join("\n")}`,
  );
  process.exit(1);
}

const categories: ApiCategory[] = CATEGORIES.map(({ title, path }) => ({
  title,
  path,
  entries: pages
    .filter((page) => page.path.startsWith(`${path}/`))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ name, path: pagePath, leadHtml }) => ({ name, path: pagePath, leadHtml })),
}));

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}api.json`, `${JSON.stringify({ categories }, null, 2)}\n`);
writeFileSync(`${OUT_DIR}api-pages.json`, `${JSON.stringify(pages)}\n`);
process.stdout.write(
  `generate-api: ${pages.length} factory pages in ${categories.length} categories\n`,
);
