import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KnowledgePage } from "@/components/knowledge/KnowledgePage";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** German-only slug; the English twin lives at /en/insights. */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "de") return {};
  const { title, description } = getDictionary("de").meta.knowledge;
  return pageMetadata({ route: "knowledge", locale: "de", title, description });
}

export default async function WissenPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "de") notFound();

  return <KnowledgePage locale="de" />;
}
