import type { Locale } from "@/lib/i18n/config";
import type { FaqItem } from "@/lib/i18n/types";
import { articlePath, localePath } from "@/lib/routes";
import { articleImageUrl } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  ORG_NAME,
  PRODUCT_NAME,
  SITE_URL,
} from "@/lib/site";

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.png`,
    email: CONTACT_EMAIL,
    sameAs: [LINKEDIN_URL],
    address: {
      "@type": "PostalAddress",
      addressCountry: "CH",
    },
  };
}

export function webSiteJsonLd(locale: Locale): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: ORG_NAME,
    url: SITE_URL,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function softwareApplicationJsonLd(locale: Locale): JsonLd {
  const description =
    locale === "de"
      ? "Eigenes System von Mainsches für Selbstständige und kleine Betriebe: Es verbindet lokale KI mit Unterlagen und Geschäftsdaten. Die KI bereitet vor, die Software prüft, der Mensch entscheidet. In Entwicklung."
      : "Mainsches' own system for self-employed professionals and small businesses: it connects local AI with documents and business data. The AI prepares, the software checks, a person decides. In development.";

  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: PRODUCT_NAME,
    applicationCategory: "BusinessApplication",
    description,
    url: `${SITE_URL}${localePath("product", locale)}`,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(items: FaqItem[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  entries: { name: string; url: string }[],
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.url,
    })),
  };
}

const organizationRef = { "@id": `${SITE_URL}/#organization` };

/** Knowledge overview; lists exactly the articles shown on the page. */
export function collectionPageJsonLd(options: {
  locale: Locale;
  name: string;
  description: string;
  articles: { title: string; url: string }[];
}): JsonLd {
  const url = `${SITE_URL}${localePath("knowledge", options.locale)}`;
  return {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: options.locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: organizationRef,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: options.articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.title,
        url: article.url,
      })),
    },
  };
}

/** Author and publisher refer to the site-wide Organization node. */
export function articleJsonLd(options: {
  locale: Locale;
  slug: string;
  technical: boolean;
  title: string;
  description: string;
  section: string;
  keywords: string[];
  publishedAt: string;
  updatedAt?: string;
  coverSrc?: string;
  citations: { name: string; url: string }[];
}): JsonLd {
  const { locale, slug } = options;
  const url = `${SITE_URL}${articlePath(slug, locale)}`;
  return {
    "@type": options.technical ? "TechArticle" : "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: options.title,
    description: options.description,
    inLanguage: locale,
    datePublished: options.publishedAt,
    dateModified: options.updatedAt ?? options.publishedAt,
    author: organizationRef,
    publisher: organizationRef,
    articleSection: options.section,
    ...(options.keywords.length > 0 && { keywords: options.keywords }),
    image: [
      ...(options.coverSrc ? [`${SITE_URL}${options.coverSrc}`] : []),
      articleImageUrl(slug, locale),
    ],
    ...(options.citations.length > 0 && {
      citation: options.citations.map((citation) => ({
        "@type": "CreativeWork",
        ...citation,
      })),
    }),
  };
}

/** Wraps one or more JSON-LD nodes into a single @graph document. */
export function jsonLdDocument(nodes: JsonLd[]): string {
  // Escaping "<" keeps any text from closing the surrounding script element.
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replaceAll("<", "\\u003c");
}
