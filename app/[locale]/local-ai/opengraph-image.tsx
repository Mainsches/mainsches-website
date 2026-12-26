/** Page metadata replaces the inherited image, so the shared one is reattached. */
export { contentType, default, size } from "../opengraph-image";

export const alt = "Mainsches — local AI consulting and Mainsches Hub";

/** Rendered once at build time instead of on every request. */
export function generateStaticParams() {
  return [{ locale: "en" }];
}
