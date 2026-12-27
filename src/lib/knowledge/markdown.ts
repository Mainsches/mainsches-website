import type {
  Blockquote,
  Definition,
  FootnoteDefinition,
  Nodes,
  Paragraph,
  Parents,
  Root,
} from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import { CALLOUTS, type Callout } from "./config";
import { ASSET_PATTERN, chartSchema, httpsUrl, type ChartData } from "./schema";

/**
 * Markdown is parsed into a syntax tree and never converted to an HTML
 * string. Raw HTML and unknown node types are rejected here, and the renderer
 * (`ArticleBody`) has no code path that could output them.
 */

export interface ImageAsset {
  file: string;
  src: string;
  width: number;
  height: number;
}

declare module "mdast" {
  interface HeadingData {
    id?: string;
  }
  interface BlockquoteData {
    callout?: Callout;
  }
  interface CodeData {
    chart?: ChartData;
  }
  interface TableData {
    caption?: string;
  }
  interface LinkData {
    /** Set for `source:` links: position in the list of sources. */
    sourceNumber?: number;
  }
  interface ImageData {
    asset?: ImageAsset;
  }
  interface FootnoteReferenceData {
    number?: number;
    refId?: string;
  }
}

export interface TocEntry {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface BodyIssue {
  line: number;
  message: string;
}

export interface ParsedBody {
  root: Root;
  footnotes: FootnoteDefinition[];
  toc: TocEntry[];
  headingIds: Set<string>;
  words: number;
  charts: ChartData[];
  issues: BodyIssue[];
}

export type LinkTarget =
  | { kind: "anchor"; id: string }
  | { kind: "article"; id: string; anchor?: string }
  | { kind: "source"; id: string }
  | { kind: "service"; id: string }
  | { kind: "path"; path: string }
  | { kind: "external"; url: string };

const processor = unified().use(remarkParse).use(remarkGfm, {
  singleTilde: false,
});

const ALLOWED_NODES = new Set<string>([
  "root",
  "paragraph",
  "heading",
  "text",
  "emphasis",
  "strong",
  "delete",
  "inlineCode",
  "code",
  "break",
  "link",
  "image",
  "list",
  "listItem",
  "blockquote",
  "thematicBreak",
  "table",
  "tableRow",
  "tableCell",
  "footnoteReference",
  "footnoteDefinition",
]);

/** Ids used by the page itself. Generated ids contain "--" and cannot clash. */
const RESERVED_IDS = new Set(["main"]);

export function parseLinkTarget(url: string): LinkTarget | null {
  const internal =
    /^(article|source|service):([A-Za-z0-9-]+)(?:#([a-z0-9-]+))?$/.exec(url);
  if (internal) {
    const [, kind, id, anchor] = internal as unknown as [
      string,
      "article" | "source" | "service",
      string,
      string | undefined,
    ];
    if (kind === "article") return { kind, id, anchor };
    return anchor ? null : { kind, id };
  }
  if (/^#[a-z0-9-]+$/.test(url)) return { kind: "anchor", id: url.slice(1) };
  if (/^\/(?!\/)[a-z0-9/-]*(#[a-z0-9-]+)?$/.test(url)) {
    return { kind: "path", path: url };
  }
  return httpsUrl.safeParse(url).success ? { kind: "external", url } : null;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function plainText(node: Nodes): string {
  if ("value" in node) return node.type === "html" ? "" : node.value;
  if ("children" in node) return node.children.map(plainText).join("");
  return node.type === "break" ? " " : "";
}

export function walk(
  node: Nodes,
  visit: (node: Nodes, parent: Parents | null) => void,
  parent: Parents | null = null,
) {
  visit(node, parent);
  if ("children" in node) {
    for (const child of [...node.children]) walk(child, visit, node);
  }
}

/** Removes the `[!NAME]` marker and stores the callout on the blockquote. */
function readCallout(node: Blockquote): string | null {
  const paragraph = node.children[0];
  if (paragraph?.type !== "paragraph") return null;
  const first = paragraph.children[0];
  if (first?.type !== "text") return null;
  const marker = /^\[!([A-Za-z]+)\][ \t]*(?:\n|$)/.exec(first.value);
  if (!marker) return null;

  const name = marker[1]!.toLowerCase();
  if (!(CALLOUTS as readonly string[]).includes(name)) {
    return `unknown callout [!${marker[1]}]; use one of ${CALLOUTS.map((c) => c.toUpperCase()).join(", ")}`;
  }
  first.value = first.value.slice(marker[0].length);
  if (!first.value) paragraph.children.shift();
  if (paragraph.children.length === 0) node.children.shift();
  node.data = { ...node.data, callout: name as Callout };
  return node.children.length === 0 ? "callout has no content" : null;
}

function readCaption(node: Paragraph): string | null {
  const match = /^(?:Tabelle|Table):\s+(\S[\s\S]*)$/.exec(plainText(node));
  return match ? match[1]!.trim() : null;
}

export function parseBody(source: string, lineOffset = 0): ParsedBody {
  const root = processor.parse(source) as Root;
  const issues: BodyIssue[] = [];
  const report = (node: Nodes, message: string) =>
    issues.push({ line: (node.position?.start.line ?? 1) + lineOffset, message });

  // Definitions may stand anywhere; collect them and take them out of the flow.
  const linkDefinitions = new Map<string, Definition>();
  const footnoteDefinitions = new Map<string, FootnoteDefinition>();
  walk(root, (node) => {
    if (node.type === "definition") linkDefinitions.set(node.identifier, node);
    if (node.type === "footnoteDefinition") {
      footnoteDefinitions.set(node.identifier, node);
    }
  });
  const restructure = (parent: Parents) => {
    const children = (parent.children as Nodes[]).filter(
      (child) =>
        child.type !== "definition" && child.type !== "footnoteDefinition",
    );
    parent.children = children.filter((child, index) => {
      const next = children[index + 1];
      if (child.type !== "paragraph" || next?.type !== "table") return true;
      const caption = readCaption(child);
      if (!caption) return true;
      next.data = { ...next.data, caption };
      return false;
    }) as typeof parent.children;
    for (const child of parent.children as Nodes[]) {
      if ("children" in child) restructure(child);
    }
  };
  restructure(root);
  for (const definition of footnoteDefinitions.values()) restructure(definition);

  // Reference-style links become ordinary links.
  const resolveReferences = (node: Nodes) => {
    if (!("children" in node)) return;
    node.children = node.children.map((child) => {
      if (child.type !== "linkReference") return child;
      const definition = linkDefinitions.get(child.identifier);
      return {
        type: "link",
        url: definition?.url ?? "",
        children: child.children,
        position: child.position,
      };
    }) as typeof node.children;
    node.children.forEach(resolveReferences);
  };
  resolveReferences(root);
  for (const definition of footnoteDefinitions.values()) {
    resolveReferences(definition);
  }

  const toc: TocEntry[] = [];
  const headingIds = new Set<string>();
  const charts: ChartData[] = [];
  const footnotes: FootnoteDefinition[] = [];
  const footnoteUses = new Map<string, number>();
  let previousDepth = 1;
  let words = 0;

  const check = (insideFootnote: boolean) => (node: Nodes, parent: Parents | null) => {
    if (node.type === "html") {
      report(node, "raw HTML is not allowed; use Markdown syntax");
      return;
    }
    if (!ALLOWED_NODES.has(node.type)) {
      report(node, `"${node.type}" is not supported in articles`);
      return;
    }

    switch (node.type) {
      case "text":
        words += node.value.split(/\s+/).filter(Boolean).length;
        if (/\[\^[^\]]+\]/.test(node.value)) {
          report(node, "footnote reference without a matching definition");
        }
        break;

      case "heading": {
        if (insideFootnote || parent?.type !== "root") {
          report(node, "headings must not be nested in other elements");
          break;
        }
        const last = node.children.at(-1);
        let id: string | undefined;
        if (last?.type === "text") {
          const custom = /\s*\{#([^}]*)\}\s*$/.exec(last.value);
          if (custom) {
            id = custom[1]!;
            last.value = last.value.slice(0, custom.index);
            if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
              report(node, `invalid heading anchor {#${id}}`);
            } else if (headingIds.has(id)) {
              report(node, `duplicate heading anchor {#${id}}`);
            }
          }
        }
        const label = plainText(node).trim();
        if (!label) report(node, "heading is empty");
        if (node.depth === 1) {
          report(node, "start with ## – the article title is the only h1");
        } else if (node.depth > 4) {
          report(node, "use heading levels ## to #### only");
        } else if (node.depth > previousDepth + 1) {
          report(node, `heading level skipped (h${previousDepth} to h${node.depth})`);
        }
        previousDepth = node.depth;

        if (!id) {
          const base = slugify(label) || "section";
          id = base;
          for (let n = 2; headingIds.has(id) || RESERVED_IDS.has(id); n += 1) {
            id = `${base}-${n}`;
          }
        }
        headingIds.add(id);
        node.data = { ...node.data, id };
        if (node.depth === 2 || node.depth === 3) {
          toc.push({ id, text: label, depth: node.depth });
        }
        break;
      }

      case "link":
        if (!parseLinkTarget(node.url)) {
          report(
            node,
            `link target "${node.url}" is not allowed; use https://, #anchor, /path, article:, source: or service:`,
          );
        } else if (!plainText(node).trim() && !node.url.startsWith("source:")) {
          report(node, `link to "${node.url}" has no text`);
        }
        break;

      case "image":
        if (parent?.type !== "paragraph" || parent.children.length !== 1) {
          report(node, "an image must stand alone in its own paragraph");
        }
        if (!ASSET_PATTERN.test(node.url)) {
          report(
            node,
            `image "${node.url}" must be a local file such as assets/name.png`,
          );
        }
        if (!node.alt?.trim()) {
          report(node, `image "${node.url}" needs an alternative text`);
        }
        break;

      case "listItem":
        if (typeof node.checked === "boolean") {
          report(node, "task lists are not supported");
        }
        break;

      case "blockquote": {
        const problem = readCallout(node);
        if (problem) report(node, problem);
        break;
      }

      case "table":
        if (!node.data?.caption) {
          report(
            node,
            'table needs a caption: put a paragraph "Tabelle: …" or "Table: …" directly above it',
          );
        }
        break;

      case "code":
        if (node.lang === "chart") {
          let value: unknown;
          try {
            value = parseYaml(node.value);
          } catch {
            report(node, "chart: block is not valid YAML");
            break;
          }
          const result = chartSchema.safeParse(value);
          if (!result.success) {
            for (const issue of result.error.issues) {
              report(node, `chart.${issue.path.join(".")}: ${issue.message}`);
            }
            break;
          }
          charts.push(result.data);
          node.data = { ...node.data, chart: result.data };
        }
        break;

      case "footnoteReference": {
        if (insideFootnote) {
          report(node, "footnotes must not reference other footnotes");
          break;
        }
        const definition = footnoteDefinitions.get(node.identifier);
        if (!definition) break;
        if (!footnotes.includes(definition)) footnotes.push(definition);
        const number = footnotes.indexOf(definition) + 1;
        const use = (footnoteUses.get(node.identifier) ?? 0) + 1;
        footnoteUses.set(node.identifier, use);
        node.data = {
          ...node.data,
          number,
          refId: `noteref--${number}${use > 1 ? `-${use}` : ""}`,
        };
        break;
      }
    }
  };

  walk(root, check(false));
  for (const footnote of footnotes) walk(footnote, check(true));
  for (const [id, definition] of footnoteDefinitions) {
    if (!footnotes.includes(definition)) {
      report(definition, `footnote [^${id}] is never referenced`);
    }
  }
  if (root.children.length === 0) {
    issues.push({ line: 1 + lineOffset, message: "article text is empty" });
  }

  return { root, footnotes, toc, headingIds, words, charts, issues };
}
