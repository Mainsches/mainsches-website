import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KnowledgePage } from "@/components/knowledge/KnowledgePage";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** English-only slug; the German twin lives at /de/wissen. */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  const { title, description } = getDictionary("en").meta.knowledge;
  return pageMetadata({ route: "knowledge", locale: "en", title, description });
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();

  return <KnowledgePage locale="en" />;
}
