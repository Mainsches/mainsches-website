import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { defaultLocale } from "@/lib/i18n/config";
import { articlePath, routeAlternates, type RouteKey } from "@/lib/routes";
import { SITE_URL, ORG_NAME } from "@/lib/site";

const OG_LOCALE: Record<Locale, string> = {
  de: "de_CH",
  en: "en_US",
};

/**
 * Builds complete page metadata: canonical, hreflang alternates (de, en,
 * x-default), Open Graph, and Twitter cards — from the central route map.
 */
export function pageMetadata(options: {
  route: RouteKey;
  locale: Locale;
  title: string;
  description: string;
}): Metadata {
  const { route, ...rest } = options;
  return localizedMetadata({ ...rest, paths: routeAlternates(route) });
}

/** Metadata of one article, with its own preview image and dates. */
export function articleMetadata(options: {
  slugs: Record<Locale, string>;
  locale: Locale;
  title: string;
  /** Title for social previews, without the brand suffix. */
  headline: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  section: string;
  tags: string[];
}): Metadata {
  const { slugs, locale, title, headline, description } = options;
  const paths = {
    de: articlePath(slugs.de, "de"),
    en: articlePath(slugs.en, "en"),
  };
  const base = localizedMetadata({ paths, locale, title, description });
  const image = {
    url: articleImageUrl(slugs[locale], locale),
    ...OG_IMAGE_SIZE,
    type: "image/png",
    alt: `${ORG_NAME}: ${headline}`,
  };

  return {
    ...base,
    authors: [{ name: ORG_NAME, url: SITE_URL }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      title: headline,
      publishedTime: options.publishedAt,
      modifiedTime: options.updatedAt ?? options.publishedAt,
      authors: [SITE_URL],
      section: options.section,
      tags: options.tags,
      images: [image],
    },
    twitter: { ...base.twitter, title: headline, images: [image] },
  };
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

/** Generated at build time by the `opengraph-image` route of the article. */
export function articleImageUrl(slug: string, locale: Locale): string {
  return `${SITE_URL}${articlePath(slug, locale)}/opengraph-image`;
}

function localizedMetadata(options: {
  paths: Record<Locale, string>;
  locale: Locale;
  title: string;
  description: string;
}): Metadata {
  const { paths, locale, title, description } = options;
  const canonical = `${SITE_URL}${paths[locale]}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        de: `${SITE_URL}${paths.de}`,
        en: `${SITE_URL}${paths.en}`,
        "x-default": `${SITE_URL}${paths[defaultLocale]}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: ORG_NAME,
      title,
      description,
      url: canonical,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter(
        (value) => value !== OG_LOCALE[locale],
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
