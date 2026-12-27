import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { parse as parseYaml } from "yaml";
import type { z } from "zod";
import { locales, type Locale } from "@/lib/i18n/config";
import { articlePath, routeDefs } from "@/lib/routes";
import { KNOWLEDGE_SERVICES, type KnowledgeService } from "./config";
import { serviceHref } from "./links";
import {
  parseBody,
  parseLinkTarget,
  walk,
  type ImageAsset,
  type ParsedBody,
} from "./markdown";
import {
  articleSchema,
  ASSET_PATTERN,
  translationSchema,
  type ArticleData,
  type TranslationData,
} from "./schema";

export interface ArticleTranslation extends TranslationData {
  body: Pick<ParsedBody, "root" | "footnotes" | "toc">;
  readingMinutes: number;
}

export interface Article extends Omit<ArticleData, "cover" | "status"> {
  cover?: ImageAsset;
  translations: Record<Locale, ArticleTranslation>;
  /** Files that published text refers to, and therefore the only public ones. */
  assets: ImageAsset[];
}

/** Lists every problem at once, each with its file and field or line. */
export class KnowledgeValidationError extends Error {
  constructor(readonly issues: string[]) {
    super(
      `Knowledge content is invalid (${issues.length}):\n${issues.map((issue) => `  - ${issue}`).join("\n")}`,
    );
    this.name = "KnowledgeValidationError";
  }
}

const WORDS_PER_MINUTE = 200;

/** Calendar day in Switzerland, where publication dates are set. */
export function currentDate(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Zurich",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

interface Candidate {
  data: ArticleData;
  translations: Record<Locale, { data: TranslationData; body: ParsedBody }>;
  assets: Map<string, ImageAsset>;
}

/**
 * Reads, validates and resolves all published articles. Drafts are dropped
 * right after their status is known: their text is never parsed or returned,
 * so nothing downstream can leak it.
 */
export function loadKnowledge(root: string, today = currentDate()): Article[] {
  const issues: string[] = [];
  const drafts = new Set<string>();
  const candidates: Candidate[] = [];

  const folders = fs.existsSync(root)
    ? fs
        .readdirSync(root, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
    : [];

  const identities = new Map<string, string>();
  for (const folder of folders) {
    const candidate = readArticle(root, folder, today, issues, drafts, identities);
    if (candidate) candidates.push(candidate);
  }

  checkSlugs(candidates, issues);
  const byId = new Map(candidates.map((entry) => [entry.data.id, entry]));
  for (const candidate of candidates) {
    resolveReferences(candidate, byId, drafts, issues);
  }
  if (issues.length > 0) throw new KnowledgeValidationError(issues);

  return candidates
    .map(toArticle)
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id),
    );
}

function addSchemaIssues(error: z.ZodError, file: string, issues: string[]) {
  for (const issue of error.issues) {
    const field = issue.path.join(".") || "metadata";
    issues.push(`${file}: ${field}: ${issue.message}`);
  }
}

function readArticle(
  root: string,
  folder: string,
  today: string,
  issues: string[],
  drafts: Set<string>,
  identities: Map<string, string>,
): Candidate | null {
  const directory = path.join(/* turbopackIgnore: true */ root, folder);
  const metaFile = `${folder}/article.yaml`;

  let raw: unknown;
  try {
    raw = parseYaml(fs.readFileSync(path.join(/* turbopackIgnore: true */ directory, "article.yaml"), "utf8"));
  } catch (error) {
    const missing = (error as NodeJS.ErrnoException).code === "ENOENT";
    issues.push(
      `${metaFile}: ${missing ? "file is missing" : `not valid YAML (${(error as Error).message.split("\n")[0]})`}`,
    );
    return null;
  }

  const { status, id } = (raw ?? {}) as { status?: unknown; id?: unknown };
  if (status === "draft") {
    drafts.add(folder);
    return null;
  }
  if (status !== "published") {
    issues.push(`${metaFile}: status: must be "draft" or "published"`);
    return null;
  }

  if (typeof id === "string") {
    const other = identities.get(id);
    if (other) {
      issues.push(`${metaFile}: id: "${id}" is already used by ${other}/`);
    } else {
      identities.set(id, folder);
    }
  }

  const parsed = articleSchema.safeParse(raw);
  if (!parsed.success) addSchemaIssues(parsed.error, metaFile, issues);
  const data = parsed.data;

  if (data) {
    if (data.id !== folder) {
      issues.push(`${metaFile}: id: "${data.id}" must equal the folder name "${folder}"`);
    }
    if (data.publishedAt > today) {
      issues.push(
        `${metaFile}: publishedAt: ${data.publishedAt} is in the future (today is ${today}); keep status: draft until then`,
      );
    }
    if (data.updatedAt && data.updatedAt < data.publishedAt) {
      issues.push(`${metaFile}: updatedAt: ${data.updatedAt} is before publishedAt ${data.publishedAt}`);
    }
    if (data.updatedAt && data.updatedAt > today) {
      issues.push(`${metaFile}: updatedAt: ${data.updatedAt} is in the future (today is ${today})`);
    }
    if (data.benchmark && data.benchmark.testedOn > (data.updatedAt ?? data.publishedAt)) {
      issues.push(`${metaFile}: benchmark.testedOn: is after the publication date`);
    }
    for (const source of data.sources) {
      if (source.accessed > today) {
        issues.push(`${metaFile}: sources.${source.id}.accessed: is in the future`);
      }
    }
    const lists: Record<string, string[]> = {
      related: data.related,
      services: data.services,
      sources: data.sources.map((source) => source.id),
    };
    for (const [field, values] of Object.entries(lists)) {
      const duplicate = values.find((value, i) => values.indexOf(value) !== i);
      if (duplicate) issues.push(`${metaFile}: ${field}: "${duplicate}" is listed twice`);
    }
  }

  const assets = new Map<string, ImageAsset>();
  const loadAsset = (reference: string, where: string) => {
    const file = ASSET_PATTERN.exec(reference)?.[1];
    if (!file) return undefined; // Reported with the reference itself.
    const known = assets.get(file);
    if (known) return known;
    const asset = readAsset(directory, folder, file);
    if (typeof asset === "string") {
      issues.push(`${where}: ${asset}`);
      return undefined;
    }
    assets.set(file, asset);
    return asset;
  };
  if (data?.cover) loadAsset(data.cover, `${metaFile}: cover`);

  const translations: Partial<Candidate["translations"]> = {};
  for (const locale of locales) {
    const translation = readTranslation(directory, folder, locale, issues);
    if (!translation) continue;
    translations[locale] = translation;
    const file = `${folder}/${locale}.md`;
    if (data?.cover && !translation.data.coverAlt) {
      issues.push(`${file}: coverAlt: required because article.yaml sets a cover`);
    }
    for (const tree of [translation.body.root, ...translation.body.footnotes]) {
      walk(tree, (node) => {
        if (node.type !== "image") return;
        const asset = loadAsset(node.url, file);
        if (asset) node.data = { ...node.data, asset };
      });
    }
  }

  const { de, en } = translations;
  if (de && en) comparePair(folder, de, en, issues);
  return data && de && en ? { data, translations: { de, en }, assets } : null;
}

function readTranslation(
  directory: string,
  folder: string,
  locale: Locale,
  issues: string[],
) {
  const file = `${folder}/${locale}.md`;
  const fullPath = path.join(/* turbopackIgnore: true */ directory, `${locale}.md`);
  if (!fs.existsSync(fullPath)) {
    issues.push(
      `${file}: required translation is missing; published articles need de.md and en.md`,
    );
    return null;
  }

  const source = fs
    .readFileSync(fullPath, "utf8")
    .replace(/^\uFEFF/, "")
    .replaceAll("\r\n", "\n");
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(source);
  if (!match) {
    issues.push(`${file}: frontmatter between two --- lines is missing`);
    return null;
  }

  let frontmatter: unknown;
  try {
    frontmatter = parseYaml(match[1]!);
  } catch (error) {
    issues.push(`${file}: frontmatter is not valid YAML (${(error as Error).message.split("\n")[0]})`);
    return null;
  }
  const parsed = translationSchema.safeParse(frontmatter);
  if (!parsed.success) addSchemaIssues(parsed.error, file, issues);

  const lineOffset = match[0].split("\n").length - 1;
  const body = parseBody(source.slice(match[0].length), lineOffset);
  for (const issue of body.issues) {
    issues.push(`${file}:${issue.line}: ${issue.message}`);
  }
  if (!parsed.success) return null;
  if (parsed.data.locale !== locale) {
    issues.push(`${file}: locale: is "${parsed.data.locale}" but the file name says "${locale}"`);
  }
  return { data: parsed.data, body };
}

/** The language versions must agree on everything that carries evidence. */
function comparePair(
  folder: string,
  de: Candidate["translations"]["de"],
  en: Candidate["translations"]["en"],
  issues: string[],
) {
  if (de.data.keyFindings?.length !== en.data.keyFindings?.length) {
    issues.push(`${folder}: keyFindings: de.md and en.md need the same number of entries`);
  }
  const values = (body: ParsedBody) =>
    JSON.stringify(body.charts.map((chart) => chart.data.map((d) => d.value)));
  if (values(de.body) !== values(en.body)) {
    issues.push(`${folder}: chart: values in de.md and en.md differ`);
  }
}

/** Returns the asset, or a message describing why it cannot be used. */
function readAsset(
  directory: string,
  id: string,
  file: string,
): ImageAsset | string {
  const assetDirectory = path.join(/* turbopackIgnore: true */ directory, "assets");
  const fullPath = path.join(/* turbopackIgnore: true */ assetDirectory, file);
  try {
    // A symbolic link must not lead out of the article's own folder.
    const real = fs.realpathSync(fullPath);
    if (path.dirname(real) !== fs.realpathSync(assetDirectory)) {
      return `asset "assets/${file}" points outside the assets directory`;
    }
    const { width, height } = imageSize(fs.readFileSync(real));
    return { file, src: `/knowledge-assets/${id}/${file}`, width, height };
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "ENOENT"
      ? `asset "assets/${file}" does not exist`
      : `asset "assets/${file}" is not a readable image`;
  }
}

function checkSlugs(candidates: Candidate[], issues: string[]) {
  for (const locale of locales) {
    const seen = new Map<string, string>();
    for (const { data, translations } of candidates) {
      const { slug } = translations[locale].data;
      const other = seen.get(slug);
      if (other) {
        issues.push(`${data.id}/${locale}.md: slug: "${slug}" is already used by ${other}/${locale}.md`);
      }
      seen.set(slug, data.id);
    }
  }
}

/** Checks references and replaces `article:`, `source:` and `service:` links. */
function resolveReferences(
  candidate: Candidate,
  byId: Map<string, Candidate>,
  drafts: Set<string>,
  issues: string[],
) {
  const { data, translations } = candidate;
  const describeMissing = (id: string) =>
    drafts.has(id) ? `article "${id}" is still a draft` : `article "${id}" does not exist or is invalid`;

  for (const id of data.related) {
    if (id === data.id) {
      issues.push(`${data.id}/article.yaml: related: an article cannot reference itself`);
    } else if (!byId.has(id)) {
      issues.push(`${data.id}/article.yaml: related: ${describeMissing(id)}`);
    }
  }

  for (const locale of locales) {
    const { body } = translations[locale];
    const paths = new Set<string>(Object.values(routeDefs).map((r) => r[locale]));

    for (const tree of [body.root, ...body.footnotes]) {
      walk(tree, (node) => {
        if (node.type !== "link") return;
        const target = parseLinkTarget(node.url);
        if (!target) return; // Already reported while parsing.
        const report = (message: string) =>
          issues.push(`${data.id}/${locale}.md: link "${node.url}": ${message}`);

        switch (target.kind) {
          case "anchor":
            if (!body.headingIds.has(target.id)) report("no such heading in this article");
            break;
          case "article": {
            const other = byId.get(target.id)?.translations[locale];
            if (!other) {
              report(describeMissing(target.id));
              break;
            }
            if (target.anchor && !other.body.headingIds.has(target.anchor)) {
              report("no such heading in the target article");
            }
            node.url = `${articlePath(other.data.slug, locale)}${target.anchor ? `#${target.anchor}` : ""}`;
            break;
          }
          case "source": {
            const index = data.sources.findIndex((s) => s.id === target.id);
            if (index < 0) {
              report("not listed under sources in article.yaml");
              break;
            }
            node.url = `#source--${target.id}`;
            node.data = { ...node.data, sourceNumber: index + 1 };
            break;
          }
          case "service":
            if (!(KNOWLEDGE_SERVICES as readonly string[]).includes(target.id)) {
              report(`unknown service; use one of ${KNOWLEDGE_SERVICES.join(", ")}`);
              break;
            }
            node.url = serviceHref(target.id as KnowledgeService, locale);
            break;
          case "path":
            if (!paths.has(target.path.split("#")[0]!)) {
              report(`not a page of the ${locale} site; use article: for articles`);
            }
            break;
        }
      });
    }
  }
}

function toArticle({ data, translations, assets }: Candidate): Article {
  const { cover, ...shared } = data;
  const translate = (locale: Locale): ArticleTranslation => {
    const { data: meta, body } = translations[locale];
    return {
      ...meta,
      body: { root: body.root, footnotes: body.footnotes, toc: body.toc },
      readingMinutes: Math.max(1, Math.round(body.words / WORDS_PER_MINUTE)),
    };
  };
  return {
    ...shared,
    cover: cover ? assets.get(cover.replace("assets/", "")) : undefined,
    assets: [...assets.values()],
    translations: { de: translate("de"), en: translate("en") },
  };
}
