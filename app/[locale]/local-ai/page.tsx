import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalAiPage } from "@/components/localAi/LocalAiPage";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** English-only slug; the German twin lives at /de/lokale-ki. */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  const dict = getDictionary("en");
  return pageMetadata({
    route: "localAi",
    locale: "en",
    title: dict.meta.localAi.title,
    description: dict.meta.localAi.description,
  });
}

export default async function LocalAiRoutePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();

  return <LocalAiPage locale="en" />;
}
