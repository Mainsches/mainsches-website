import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalAiPage } from "@/components/localAi/LocalAiPage";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** German-only slug; the English twin lives at /en/local-ai. */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "de") return {};
  const dict = getDictionary("de");
  return pageMetadata({
    route: "localAi",
    locale: "de",
    title: dict.meta.localAi.title,
    description: dict.meta.localAi.description,
  });
}

export default async function LokaleKiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "de") notFound();

  return <LocalAiPage locale="de" />;
}
