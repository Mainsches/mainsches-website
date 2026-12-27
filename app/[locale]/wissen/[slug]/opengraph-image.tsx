import { articleStaticParams } from "@/components/knowledge/ArticlePage";
import { knowledgeOgImage } from "@/components/knowledge/ogImage";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const dynamicParams = false;

/** Rendered at build time, for published articles only. */
export function generateStaticParams() {
  return articleStaticParams("de");
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return knowledgeOgImage("de", slug);
}
