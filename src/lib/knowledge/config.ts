/**
 * Stable identifiers of the knowledge area. Labels live in the dictionaries
 * (`dict.knowledge`), so a missing translation is a compile error. This module
 * is free of Node.js APIs and safe to import from client components.
 */
export const KNOWLEDGE_CATEGORIES = [
  "benchmarks",
  "local-ai",
  "engineering",
  "practice",
] as const;
export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

/** Technical types are published as schema.org TechArticle, others as Article. */
export const ARTICLE_TYPES = [
  "explainer",
  "insight",
  "benchmark",
  "evaluation",
  "experiment",
] as const;
export type ArticleType = (typeof ARTICLE_TYPES)[number];

/** Everything an article may point to under "relevant services". */
export const KNOWLEDGE_SERVICES = [
  "localAi",
  "assessment",
  "toolConsulting",
  "localAiIntegration",
  "customAiDevelopment",
  "potentialAnalysis",
  "starterCourses",
  "automation",
  "aiWebsites",
] as const;
export type KnowledgeService = (typeof KNOWLEDGE_SERVICES)[number];

export const KNOWLEDGE_PRODUCTS = ["mainsches-hub"] as const;

/** Written as `> [!MEASURED]` on the first line of a blockquote. */
export const CALLOUTS = [
  "definition",
  "measured",
  "observation",
  "interpretation",
  "hypothesis",
  "limitation",
] as const;
export type Callout = (typeof CALLOUTS)[number];

/** One row of the overview. The only article data sent to the browser. */
export interface KnowledgeIndexEntry {
  id: string;
  href: string;
  title: string;
  summary: string;
  category: KnowledgeCategory;
  tags: string[];
  dateIso: string;
  date: string;
  readingTime: string;
}

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Every search term must occur in the title, summary, category or tags. */
export function filterEntries(
  entries: KnowledgeIndexEntry[],
  query: string,
  category: KnowledgeCategory | null,
  categoryLabels: Record<KnowledgeCategory, string>,
): KnowledgeIndexEntry[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    if (category && entry.category !== category) return false;
    const haystack = normalize(
      [
        entry.title,
        entry.summary,
        categoryLabels[entry.category],
        ...entry.tags,
      ].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
