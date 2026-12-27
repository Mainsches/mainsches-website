import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { isLocale, locales } from "@/lib/i18n/config";
import { pageOgImage } from "@/lib/og/pageOgImage";
import { OG_IMAGE_SIZE } from "@/lib/seo";
import { ORG_NAME } from "@/lib/site";

export type OgPageKind =
  | "product"
  | "workflows"
  | "security"
  | "useCases"
  | "services"
  | "pilot"
  | "legal"
  | "privacy";

function pageContent(locale: Locale, kind: OgPageKind) {
  const dict = getDictionary(locale);
  switch (kind) {
    case "product":
      return {
        title: dict.product.heroTitle,
        label: dict.nav.productOverview,
      };
    case "workflows":
      return {
        title: dict.workflowsPage.heroTitle,
        label: dict.nav.workflows,
      };
    case "security":
      return {
        title: dict.securityPage.heroTitle,
        label: dict.nav.security,
      };
    case "useCases":
      return {
        title: dict.useCasesPage.heroTitle,
        label: dict.nav.useCases,
      };
    case "services":
      return {
        title: dict.servicesPage.heroTitle,
        label: dict.nav.services,
      };
    case "pilot":
      return {
        title: dict.pilotPage.heroTitle,
        label: dict.nav.pilot,
      };
    case "legal":
      return {
        title: dict.legalPage.heroTitle,
        label: dict.footer.impressum,
      };
    case "privacy":
      return {
        title: dict.privacyPage.heroTitle,
        label: dict.footer.privacy,
      };
  }
}

/** Factory for route-level `opengraph-image.tsx` files. */
export function buildRouteOpenGraphImage(
  kind: OgPageKind,
  allowedLocales: readonly Locale[] = locales,
) {
  return {
    size: OG_IMAGE_SIZE,
    contentType: "image/png",
    dynamicParams: false,
    alt: `${ORG_NAME} — social preview`,
    generateStaticParams() {
      return allowedLocales.map((locale) => ({ locale }));
    },
    default: async function OpenGraphImage({
      params,
    }: {
      params: Promise<{ locale: string }>;
    }) {
      const { locale: raw } = await params;
      if (!isLocale(raw) || !allowedLocales.includes(raw)) notFound();
      const { title, label } = pageContent(raw, kind);
      return pageOgImage({ title, label });
    },
  };
}