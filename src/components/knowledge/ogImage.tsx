import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { getArticleBySlug } from "@/lib/knowledge";
import { OG_IMAGE_SIZE } from "@/lib/seo";
import { ORG_NAME } from "@/lib/site";

let logoDataUrl: string | undefined;

async function mainschesLogo(): Promise<string | undefined> {
  if (logoDataUrl !== undefined) return logoDataUrl;
  try {
    const file = await readFile(
      path.join(process.cwd(), "public/assets/logo.png"),
    );
    logoDataUrl = `data:image/png;base64,${file.toString("base64")}`;
    return logoDataUrl;
  } catch {
    return undefined;
  }
}

/** Preview image of the overview, or of one published article. */
export async function knowledgeOgImage(locale: Locale, slug?: string) {
  const dict = getDictionary(locale);
  const article = slug === undefined ? undefined : getArticleBySlug(slug, locale);
  if (slug !== undefined && !article) notFound();

  const title = article
    ? article.translations[locale].title
    : dict.knowledge.titleLines.join(" ");
  const label = article
    ? dict.knowledge.categories[article.category]
    : dict.nav.knowledge;
  // Titles may have up to 140 characters; each step keeps them within the frame.
  const fontSize = title.length > 100 ? 52 : title.length > 60 ? 62 : 74;
  const logo = await mainschesLogo();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0b0b0c",
          color: "#f4f3ef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {logo ? (
              // OG images are rendered by Satori, not Next/Image.
              // eslint-disable-next-line @next/next/no-img-element -- satori runtime
              <img src={logo} alt="" width={36} height={36} />
            ) : (
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 9999,
                  backgroundColor: "#d4af37",
                }}
              />
            )}
            {ORG_NAME}
          </div>
          <div style={{ color: "#d4af37" }}>{label}</div>
        </div>

        <div
          style={{
            display: "flex",
            maxWidth: 1040,
            fontSize,
            lineHeight: 1.16,
            letterSpacing: -1.5,
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Scale />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 26,
              color: "#a7a6a0",
            }}
          >
            <div>mainsches.com</div>
            {article ? <div>{dict.nav.knowledge}</div> : null}
          </div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}

/** The measuring scale from the overview page. */
function Scale() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        height: 22,
        borderBottom: "1px solid #33333b",
      }}
    >
      {Array.from({ length: 67 }, (_, index) => (
        <div
          key={index}
          style={{
            width: index === 0 ? 3 : 1,
            height: index === 0 ? 22 : index % 6 === 0 ? 14 : 7,
            backgroundColor: index === 0 ? "#d4af37" : "#4a4a54",
          }}
        />
      ))}
    </div>
  );
}