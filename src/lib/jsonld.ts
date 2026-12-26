import type { Locale } from "@/lib/i18n/config";
import type { FaqItem } from "@/lib/i18n/types";
import { localePath } from "@/lib/routes";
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

/** Wraps one or more JSON-LD nodes into a single @graph document. */
export function jsonLdDocument(nodes: JsonLd[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  });
}
