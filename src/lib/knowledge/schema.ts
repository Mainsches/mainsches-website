import { z } from "zod";
import { locales, type Locale } from "@/lib/i18n/config";
import { ORG_NAME } from "@/lib/site";
import {
  ARTICLE_TYPES,
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_PRODUCTS,
  KNOWLEDGE_SERVICES,
} from "./config";

export type Localized = Record<Locale, string>;

export const TITLE_SUFFIX = ` | ${ORG_NAME}`;
const MAX_SEO_TITLE = 70;

const text = z.string().trim().min(1);

/** Either one string for both languages or `{ de: …, en: … }`. */
const localized = z
  .union([text, z.strictObject({ de: text, en: text })], {
    error: "expected a text or both { de: …, en: … }",
  })
  .transform(
    (value): Localized =>
      typeof value === "string" ? { de: value, en: value } : value,
  );

const kebab = z
  .string()
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "use lowercase letters a-z, digits and single hyphens",
  );

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const isoDate = z
  .string({ error: "expected a date as YYYY-MM-DD" })
  .refine(isCalendarDate, "expected an existing date as YYYY-MM-DD");

function isHttpsUrl(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password;
}

export const httpsUrl = z
  .string()
  .refine(isHttpsUrl, "expected a complete https:// address");

/** Plain file name inside the article's assets directory; no subfolders. */
export const ASSET_PATTERN =
  /^assets\/([a-z0-9][a-z0-9_-]*\.(?:png|jpg|jpeg|webp|avif))$/;

const linkedinPost = httpsUrl.refine(
  (value) =>
    /^https:\/\/www\.linkedin\.com\/(posts|feed\/update|pulse)\/./.test(value),
  "expected the public address of a LinkedIn post",
);

const localizedUrl = z
  .union([httpsUrl, z.strictObject({ de: httpsUrl, en: httpsUrl })], {
    error: "expected an https:// address or both { de: …, en: … }",
  })
  .transform(
    (value): Localized =>
      typeof value === "string" ? { de: value, en: value } : value,
  );

/** `article.yaml`: everything both languages share. */
export const articleSchema = z.strictObject({
  id: kebab,
  status: z.literal("published"),
  category: z.enum(KNOWLEDGE_CATEGORIES),
  type: z.enum(ARTICLE_TYPES),
  tags: z.array(localized).default([]),
  publishedAt: isoDate,
  updatedAt: isoDate.optional(),
  featured: z.boolean().default(false),
  cover: z
    .string()
    .regex(ASSET_PATTERN, "expected assets/<file>.png|jpg|webp|avif")
    .optional(),
  related: z.array(kebab).default([]),
  services: z.array(z.enum(KNOWLEDGE_SERVICES)).default([]),
  product: z.enum(KNOWLEDGE_PRODUCTS).optional(),
  linkedinUrl: linkedinPost.optional(),
  sources: z
    .array(
      z.strictObject({
        id: kebab,
        title: localized,
        publisher: localized,
        url: localizedUrl,
        accessed: isoDate,
      }),
    )
    .default([]),
  benchmark: z
    .strictObject({
      testedOn: isoDate,
      environment: z
        .array(z.strictObject({ label: localized, value: localized }))
        .min(1),
    })
    .optional(),
});

/** Frontmatter of `de.md` / `en.md`: only what differs by language. */
export const translationSchema = z
  .strictObject({
    locale: z.enum(locales),
    slug: kebab,
    title: text.max(140),
    seoTitle: text.optional(),
    description: text.min(50).max(180),
    summary: text.min(40).max(360),
    keyFindings: z.array(text).min(1).optional(),
    coverAlt: text.optional(),
  })
  .superRefine((value, context) => {
    const title = `${value.seoTitle ?? value.title}${TITLE_SUFFIX}`;
    if (title.length > MAX_SEO_TITLE) {
      context.addIssue({
        code: "custom",
        path: ["seoTitle"],
        message: `browser title "${title}" has ${title.length} characters (max. ${MAX_SEO_TITLE}); add a shorter seoTitle`,
      });
    }
  });

/** Content of a ```chart block. */
export const chartSchema = z.strictObject({
  title: text,
  unit: text,
  /** Where the numbers come from; always shown below the chart. */
  note: text,
  better: z.enum(["higher", "lower"]).optional(),
  data: z
    .array(
      z.strictObject({ label: text, value: z.number().finite().nonnegative() }),
    )
    .min(2),
});

export type ArticleData = z.infer<typeof articleSchema>;
export type TranslationData = z.infer<typeof translationSchema>;
export type ChartData = z.infer<typeof chartSchema>;
