import sizeOf from "image-size";

const SITE = "https://mainsches.com";
const base = process.env.OG_VERIFY_BASE ?? "http://127.0.0.1:3100";

async function sitemapPaths() {
  const response = await fetch(`${base}/sitemap.xml`);
  const xml = await response.text();
  const locs = [...xml.matchAll(/<loc>https:\/\/mainsches\.com([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  return locs;
}

function linkHref(html, rel) {
  const escaped = rel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(`<link[^>]+rel="${escaped}"[^>]+href="([^"]*)"`, "i"),
  );
  if (match) return match[1];
  const match2 = html.match(
    new RegExp(`<link[^>]+href="([^"]*)"[^>]+rel="${escaped}"`, "i"),
  );
  return match2?.[1] ?? null;
}

function meta(html, property) {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(
      `<meta[^>]+(?:property|name)="${escaped}"[^>]+content="([^"]*)"`,
      "i",
    ),
  );
  if (match) return match[1];
  const match2 = html.match(
    new RegExp(
      `<meta[^>]+content="([^"]*)"[^>]+(?:property|name)="${escaped}"`,
      "i",
    ),
  );
  return match2?.[1] ?? null;
}

function resolveImageUrl(imageUrl, pageUrl) {
  if (!imageUrl) return null;
  if (imageUrl.startsWith("http")) return imageUrl;
  const origin = new URL(pageUrl).origin;
  return `${origin}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
}

async function verifyPath(path) {
  const pageUrl = `${base}${path}`;
  const response = await fetch(pageUrl);
  const html = await response.text();
  const canonical = linkHref(html, "canonical");
  const ogTitle = meta(html, "og:title");
  const ogDescription = meta(html, "og:description");
  const ogUrl = meta(html, "og:url");
  const ogImage = meta(html, "og:image");
  const twitterCard = meta(html, "twitter:card");
  const twitterImage =
    meta(html, "twitter:image") ?? meta(html, "twitter:image:src");
  const effectiveImage = twitterImage ?? ogImage;
  const imageUrl = resolveImageUrl(effectiveImage, pageUrl);

  let imageStatus = null;
  let imageType = null;
  let imageWidth = null;
  let imageHeight = null;

  if (imageUrl) {
    const localImage = imageUrl.replace(SITE, base);
    const imgRes = await fetch(localImage);
    imageStatus = imgRes.status;
    imageType = imgRes.headers.get("content-type");
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    const dims = sizeOf(buffer);
    imageWidth = dims.width;
    imageHeight = dims.height;
  }

  const problems = [];
  if (response.status !== 200) problems.push(`status ${response.status}`);
  if (!canonical?.startsWith(`${SITE}${path}`)) {
    problems.push(`canonical ${canonical}`);
  }
  if (!ogTitle) problems.push("missing og:title");
  if (!ogDescription) problems.push("missing og:description");
  if (!ogUrl?.startsWith(`${SITE}${path}`)) problems.push(`og:url ${ogUrl}`);
  if (!ogImage || ogImage.includes("localhost") || ogImage.includes("vercel.app")) {
    problems.push(`og:image ${ogImage}`);
  }
  if (twitterCard !== "summary_large_image") {
    problems.push(`twitter:card ${twitterCard}`);
  }
  if (!effectiveImage) problems.push("no effective twitter image");
  if (imageStatus !== 200) problems.push(`image status ${imageStatus}`);
  if (!imageType?.includes("png")) problems.push(`image type ${imageType}`);
  if (imageWidth !== 1200 || imageHeight !== 630) {
    problems.push(`image size ${imageWidth}x${imageHeight}`);
  }

  return { path, ok: problems.length === 0, problems };
}

const paths = await sitemapPaths();
const results = [];
for (const path of paths) {
  results.push(await verifyPath(path));
}

const failed = results.filter((entry) => !entry.ok);
for (const entry of failed) {
  console.error(entry.path, entry.problems.join("; "));
}

console.log(
  `Verified ${results.filter((e) => e.ok).length}/${results.length} public URLs`,
);
if (failed.length > 0) process.exit(1);