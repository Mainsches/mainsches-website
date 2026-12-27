import path from "node:path";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { articlePath, type ArticleSlugPair } from "@/lib/routes";
import type { KnowledgeIndexEntry } from "./config";
import { loadKnowledge, type Article } from "./loader";

export type { Article, ArticleTranslation } from "./loader";

/**
 * The bundler must not trace this path: it would add unrelated project files
 * to every server function. next.config.ts includes the folder explicitly.
 */
export const CONTENT_ROOT = path.join(
  /* turbopackIgnore: true */ process.cwd(),
  "content",
  "knowledge",
);

let cache: Article[] | undefined;

/**
 * All published articles, newest first. Server only. Content is read once per
 * process; in development every call reads it again so that edits show up.
 */
export function getArticles(): Article[] {
  if (!cache || process.env.NODE_ENV === "development") {
    cache = loadKnowledge(CONTENT_ROOT);
  }
  return cache;
}

export function getArticleBySlug(
  slug: string,
  locale: Locale,
): Article | undefined {
  return getArticles().find((a) => a.translations[locale].slug === slug);
}

/** Lets the language switcher map an article to its translation. */
export function getArticleSlugPairs(): ArticleSlugPair[] {
  return getArticles().map(({ translations }) => ({
    de: translations.de.slug,
    en: translations.en.slug,
  }));
}

export function articlePaths(article: Article): Record<Locale, string> {
  return {
    de: articlePath(article.translations.de.slug, "de"),
    en: articlePath(article.translations.en.slug, "en"),
  };
}

export function lastModified(article: Article): string {
  return article.updatedAt ?? article.publishedAt;
}

export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "de" ? "de-CH" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatReadingTime(minutes: number, dict: Dictionary): string {
  return dict.knowledge.readingTime.replace("{minutes}", String(minutes));
}

export function toIndexEntry(
  article: Article,
  dict: Dictionary,
): KnowledgeIndexEntry {
  const { locale } = dict;
  const { slug, title, summary, readingMinutes } = article.translations[locale];
  return {
    id: article.id,
    href: articlePath(slug, locale),
    title,
    summary,
    category: article.category,
    tags: article.tags.map((tag) => tag[locale]),
    dateIso: article.publishedAt,
    date: formatDate(article.publishedAt, locale),
    readingTime: formatReadingTime(readingMinutes, dict),
  };
}

/**
 * Manually chosen articles first. Only if there are none, articles sharing a
 * tag or the category follow, ranked by overlap and then by date.
 */
export function relatedArticles(
  article: Article,
  all: Article[],
  limit = 3,
): Article[] {
  if (article.related.length > 0) {
    return article.related
      .map((id) => all.find((other) => other.id === id))
      .filter((other): other is Article => Boolean(other))
      .slice(0, limit);
  }
  const tags = new Set(article.tags.map((tag) => tag.en.toLowerCase()));
  const score = (other: Article) =>
    2 * other.tags.filter((tag) => tags.has(tag.en.toLowerCase())).length +
    (other.category === article.category ? 1 : 0);
  return all
    .filter((other) => other.id !== article.id && score(other) > 0)
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.id.localeCompare(b.id),
    )
    .slice(0, limit);
}
