import { readFile } from "node:fs/promises";
import path from "node:path";

let logoDataUrl: string | undefined;

/** Inline logo for Satori / `next/og` image routes. */
export async function mainschesLogo(): Promise<string | undefined> {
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