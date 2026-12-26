import type { Locale } from "@/lib/i18n/config";
import { localAiDe } from "./de";
import { localAiEn } from "./en";
import type { LocalAiContent } from "./types";

const content: Record<Locale, LocalAiContent> = {
  de: localAiDe,
  en: localAiEn,
};

export function getLocalAiContent(locale: Locale): LocalAiContent {
  return content[locale];
}
