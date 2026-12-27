import type { MetadataRoute } from "next";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { articlePaths, getArticles, lastModified } from "@/lib/knowledge";
import { routeDefs, type RouteKey } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

const PRIORITIES: Record<RouteKey, number> = {
  home: 1,
  product: 0.9,
  workflows: 0.8,
  security: 0.8,
  useCases: 0.8,
  localAi: 0.9,
  knowledge: 0.8,
  services: 0.8,
  pilot: 0.9,
  legal: 0.3,
  privacy: 0.3,
};

/** Both language versions of a page, each with the full set of alternates. */
function pair(
  paths: Record<Locale, string>,
  priority: number,
  modified?: string,
): MetadataRoute.Sitemap {
  return (["de", "en"] as const).map((locale) => ({
    url: `${SITE_URL}${paths[locale]}`,
    ...(modified && { lastModified: modified }),
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: {
        de: `${SITE_URL}${paths.de}`,
        en: `${SITE_URL}${paths.en}`,
        "x-default": `${SITE_URL}${paths[defaultLocale]}`,
      },
    },
  }));
}

/** Only pages with a real editorial date carry lastModified. */
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  const newest = articles.map(lastModified).sort().at(-1);

  return [
    ...(Object.keys(routeDefs) as RouteKey[]).flatMap((key) =>
      pair(
        routeDefs[key],
        PRIORITIES[key],
        key === "knowledge" ? newest : undefined,
      ),
    ),
    ...articles.flatMap((article) =>
      pair(articlePaths(article), 0.7, lastModified(article)),
    ),
  ];
}
