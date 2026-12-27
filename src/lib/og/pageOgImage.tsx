import { ImageResponse } from "next/og";
import { mainschesLogo } from "@/lib/og/logo";
import { OG_IMAGE_SIZE } from "@/lib/seo";
import { ORG_NAME } from "@/lib/site";

/** Shared 1200×630 preview for standard marketing and legal pages. */
export async function pageOgImage(options: {
  title: string;
  label: string;
}) {
  const { title, label } = options;
  const fontSize = title.length > 90 ? 52 : title.length > 55 ? 62 : 74;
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
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(212,175,55,0.12), transparent 45%)",
          color: "#f4f3ef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {logo ? (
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
          <div style={{ color: "#d4af37", maxWidth: 420, textAlign: "right" }}>
            {label}
          </div>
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

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#a7a6a0",
          }}
        >
          <div>mainsches.com</div>
          <div>Switzerland</div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}