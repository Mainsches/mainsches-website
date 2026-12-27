import { knowledgeOgImage } from "@/components/knowledge/ogImage";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Mainsches: Insights";

export const dynamicParams = false;

/** Rendered once at build time instead of on every request. */
export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default function OpenGraphImage() {
  return knowledgeOgImage("en");
}
