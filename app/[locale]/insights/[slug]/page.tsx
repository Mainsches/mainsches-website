import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArticlePage,
  articleStaticParams,
  buildArticleMetadata,
} from "@/components/knowledge/ArticlePage";

/** Only published English articles exist; every other slug is a 404. */
export const dynamicParams = false;

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return articleStaticParams("en");
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return locale === "en" ? buildArticleMetadata(slug, "en") : {};
}

export default async function InsightsArticlePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (locale !== "en") notFound();

  return <ArticlePage slug={slug} locale="en" />;
}
