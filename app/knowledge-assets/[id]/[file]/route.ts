import fs from "node:fs/promises";
import path from "node:path";
import { CONTENT_ROOT, getArticles } from "@/lib/knowledge";

/**
 * Publishes exactly the images that published articles use. They are written
 * at build time; anything else, including images of drafts, is a 404.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export function generateStaticParams() {
  return getArticles().flatMap((article) =>
    article.assets.map(({ file }) => ({ id: article.id, file })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; file: string }> },
) {
  const { id, file } = await params;
  const published = getArticles()
    .find((article) => article.id === id)
    ?.assets.some((asset) => asset.file === file);
  const contentType = CONTENT_TYPES[path.extname(file)];
  if (!published || !contentType) return new Response(null, { status: 404 });

  const data = await fs.readFile(
    path.join(/* turbopackIgnore: true */ CONTENT_ROOT, id, "assets", file),
  );
  return new Response(new Uint8Array(data), {
    headers: { "Content-Type": contentType },
  });
}
