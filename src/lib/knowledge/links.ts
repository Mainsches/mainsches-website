import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import {
  ASSESSMENT_ANCHOR,
  localePath,
  SERVICE_OFFER_ANCHORS,
} from "@/lib/routes";
import type { KnowledgeService } from "./config";

/** Localized target of a stable service identifier. */
export function serviceHref(service: KnowledgeService, locale: Locale): string {
  if (service === "localAi") return localePath("localAi", locale);
  if (service === "assessment") {
    return `${localePath("localAi", locale)}#${ASSESSMENT_ANCHOR}`;
  }
  const anchor = SERVICE_OFFER_ANCHORS[service];
  return `${localePath("services", locale)}${anchor ? `#${anchor}` : ""}`;
}

/** Labels are taken from the service pages, so they cannot drift apart. */
export function serviceLabel(service: KnowledgeService, dict: Dictionary): string {
  if (service === "localAi") return dict.knowledge.article.localAiLink;
  if (service === "assessment") return dict.knowledge.article.assessmentLink;
  return (
    dict.servicesPage.offers.find((offer) => offer.id === service)?.title ??
    dict.nav.services
  );
}
