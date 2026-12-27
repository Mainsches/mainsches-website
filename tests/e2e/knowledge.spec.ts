import { expect, test, type Page } from "@playwright/test";
import { de } from "../../src/lib/i18n/dictionaries/de";
import { en } from "../../src/lib/i18n/dictionaries/en";

const SITE = "https://mainsches.com";
const DE_ARTICLE = "/de/wissen/was-ist-lokale-ki";
const EN_ARTICLE = "/en/insights/what-is-local-ai";

const LOCALES = [
  {
    locale: "de",
    dict: de,
    overview: "/de/wissen",
    article: DE_ARTICLE,
    title: "Was ist lokale KI und wann lohnt sie sich für Unternehmen?",
    twinName: "English",
    twinOverview: "/en/insights",
    twinArticle: EN_ARTICLE,
    assessment: "/de/lokale-ki#assessment",
    anchor: "kosten",
    table: "Drei Betriebsformen im Vergleich",
    ogLocale: "de_CH",
  },
  {
    locale: "en",
    dict: en,
    overview: "/en/insights",
    article: EN_ARTICLE,
    title: "What is local AI and when does it make sense for businesses?",
    twinName: "Deutsch",
    twinOverview: "/de/wissen",
    twinArticle: DE_ARTICLE,
    assessment: "/en/local-ai#assessment",
    anchor: "costs",
    table: "Three ways of running AI compared",
    ogLocale: "en_US",
  },
] as const;

type JsonLdNode = Record<string, unknown> & { "@type": string };

async function jsonLd(page: Page): Promise<JsonLdNode[]> {
  const scripts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  return scripts.flatMap((raw) => JSON.parse(raw)["@graph"]);
}

const overflow = (page: Page) =>
  page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });

for (const entry of LOCALES) {
  const { locale, dict, overview, article, title } = entry;
  const t = dict.knowledge.article;

  test.describe(`${locale}: knowledge area`, () => {
    test("overview lists the article once and links to it", async ({ page }) => {
      const response = await page.goto(overview);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(dict.meta.knowledge.title);
      await expect(page.locator("h1")).toHaveText(
        dict.knowledge.titleLines.join(" "),
      );
      const link = page.locator("main").getByRole("link", { name: title });
      await expect(link).toHaveCount(1);
      await link.click();
      await expect(page).toHaveURL(article);
      await expect(page.locator("h1")).toHaveText(title);
    });

    test("overview metadata and structured data", async ({ page }) => {
      await page.goto(overview);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE}${overview}`,
      );
      const nodes = await jsonLd(page);
      const collection = nodes.find((n) => n["@type"] === "CollectionPage");
      expect(collection).toMatchObject({
        url: `${SITE}${overview}`,
        mainEntity: {
          itemListElement: expect.arrayContaining([
            expect.objectContaining({ name: title, url: `${SITE}${article}` }),
          ]),
        },
      });
    });

    test("article metadata: canonical, hreflang, Open Graph and dates", async ({
      page,
    }) => {
      await page.goto(article);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE}${article}`,
      );
      for (const [lang, href] of [
        ["de", DE_ARTICLE],
        ["en", EN_ARTICLE],
        ["x-default", EN_ARTICLE],
      ]) {
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${lang}"]`),
        ).toHaveAttribute("href", `${SITE}${href}`);
      }
      for (const [property, content] of [
        ["og:type", "article"],
        ["og:title", title],
        ["og:locale", entry.ogLocale],
        ["og:url", `${SITE}${article}`],
        ["og:image", `${SITE}${article}/opengraph-image`],
      ]) {
        await expect(
          page.locator(`meta[property="${property}"]`),
        ).toHaveAttribute("content", content!);
      }
      await expect(
        page.locator('meta[property="article:published_time"]'),
      ).toHaveAttribute("content", /^\d{4}-\d{2}-\d{2}/);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
    });

    test("structured data matches the visible article", async ({ page }) => {
      await page.goto(article);
      const nodes = await jsonLd(page);
      expect(nodes.map((n) => n["@type"]).sort()).toEqual([
        "Article",
        "BreadcrumbList",
        "Organization",
        "SoftwareApplication",
        "WebSite",
      ]);
      const node = nodes.find((n) => n["@type"] === "Article")!;
      const organization = { "@id": `${SITE}/#organization` };
      expect(node).toMatchObject({
        headline: title,
        inLanguage: locale,
        author: organization,
        publisher: organization,
      });
      await expect(
        page.locator("article header time").first(),
      ).toHaveAttribute("datetime", node.datePublished as string);
      expect(node.citation).toHaveLength(
        await page.locator('[id^="source--"]').count(),
      );
      const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList")!;
      expect(crumbs.itemListElement).toHaveLength(3);
    });

    test("switching language opens the translation, on desktop and mobile", async ({
      page,
    }) => {
      await page.goto(article);
      await page.getByRole("link", { name: entry.twinName }).click();
      await expect(page).toHaveURL(entry.twinArticle);

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(article);
      await page.getByRole("button", { name: dict.common.menuOpen }).click();
      const dialog = page.locator("dialog[open]");
      await expect(
        dialog.getByRole("link", { name: dict.nav.knowledge, exact: true }),
      ).toHaveAttribute("aria-current", "true");
      await dialog.getByRole("link", { name: entry.twinName }).click();
      await expect(page).toHaveURL(entry.twinArticle);

      await page.goto(overview);
      await page.getByRole("button", { name: dict.common.menuOpen }).click();
      await dialog.getByRole("link", { name: entry.twinName }).click();
      await expect(page).toHaveURL(entry.twinOverview);
    });

    test("mobile menu and footer lead to the overview", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/${locale}`);
      await expect(
        page
          .getByRole("contentinfo")
          .getByRole("link", { name: dict.nav.knowledge, exact: true }),
      ).toHaveAttribute("href", overview);
      await page.getByRole("button", { name: dict.common.menuOpen }).click();
      await page
        .locator("dialog[open]")
        .getByRole("link", { name: dict.nav.knowledge, exact: true })
        .click();
      await expect(page).toHaveURL(overview);
      await expect(page.locator("dialog[open]")).toHaveCount(0);
    });

    test("contents list matches the headings and clears the sticky header", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(article);
      const contents = page.getByRole("navigation", { name: t.contents });
      await expect(contents).toHaveCount(1);
      for (const href of await contents
        .getByRole("link")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")!))) {
        await expect(page.locator(href)).toHaveCount(1);
      }

      await contents.locator(`a[href="#${entry.anchor}"]`).click();
      await expect(page).toHaveURL(`${article}#${entry.anchor}`);
      await expect(async () => {
        const top = await page
          .locator(`#${entry.anchor}`)
          .evaluate((element) => element.getBoundingClientRect().top);
        const header = await page
          .locator("header")
          .first()
          .evaluate((element) => element.getBoundingClientRect().bottom);
        expect(top).toBeGreaterThanOrEqual(header);
        expect(top).toBeLessThan(header + 120);
      }).toPass({ timeout: 5000 });
      await expect(contents).toBeInViewport();
    });

    test("contents list is collapsible with the keyboard on mobile", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(article);
      const contents = page.getByRole("navigation", { name: t.contents });
      const link = contents.locator(`a[href="#${entry.anchor}"]`);
      await expect(link).toBeHidden();
      await contents.locator("summary").press("Enter");
      await expect(link).toBeVisible();
    });

    test("copies the canonical link and confirms it", async ({
      page,
      context,
    }) => {
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.goto(article);
      await page.getByRole("button", { name: t.copyLink }).click();
      await expect(page.getByText(t.copied)).toBeVisible();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        `${SITE}${article}`,
      );
      await expect(
        page.getByRole("link", { name: t.shareLinkedIn }),
      ).toHaveAttribute("href", new RegExp(encodeURIComponent(article)));
    });

    test("source references and service links work", async ({ page }) => {
      await page.goto(article);
      await expect(
        page.locator("#source--quantization").getByRole("link").first(),
      ).toHaveAccessibleName(
        new RegExp(`\\S \\(${dict.common.externalLinkHint}\\)$`),
      );
      const reference = page
        .getByRole("link", { name: `${t.source} 1`, exact: true })
        .first();
      await reference.click();
      await expect(page.locator("#source--quantization")).toBeInViewport();

      await page.getByRole("link", { name: t.assessmentLink }).click();
      await expect(page).toHaveURL(entry.assessment);
      await expect(page.locator("#assessment")).toBeInViewport();
    });

    test("preview images are 1200 by 630 pixels", async ({ request }) => {
      for (const path of [overview, article]) {
        const response = await request.get(`${path}/opengraph-image`);
        expect(response.status(), path).toBe(200);
        expect(response.headers()["content-type"]).toBe("image/png");
        const body = await response.body();
        expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([
          1200, 630,
        ]);
      }
    });

    test("tables scroll inside their own area on small screens", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(article);
      const region = page.getByRole("region", { name: entry.table });
      expect(
        await region.evaluate((el) => el.scrollWidth > el.clientWidth),
      ).toBe(true);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
      // At least two columns are visible before scrolling.
      const second = await region
        .getByRole("columnheader")
        .nth(1)
        .evaluate((el) => el.getBoundingClientRect().right);
      expect(second).toBeLessThanOrEqual(360);
      await expect(page.getByText(t.tableScrollHint)).toBeVisible();
    });

    test("wide tables do not show the scroll hint on desktop", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(article);
      const region = page.getByRole("region", { name: entry.table });
      expect(
        await region.evaluate((el) => el.scrollWidth > el.clientWidth),
      ).toBe(false);
      await expect(page.getByText(t.tableScrollHint)).toHaveCount(0);
    });
  });

  test.describe(`${locale}: without JavaScript`, () => {
    test.use({ javaScriptEnabled: false });

    test("overview, article and language switch stay usable", async ({
      page,
    }) => {
      await page.goto(overview);
      await page.locator("main").getByRole("link", { name: title }).click();
      await expect(page).toHaveURL(article);
      await expect(page.getByRole("table", { name: entry.table })).toBeVisible();
      await expect(page.locator(`#${entry.anchor}`)).toBeVisible();
      await expect(
        page.getByRole("button", { name: t.copyLink }),
      ).toBeHidden();
      await expect(
        page.getByRole("link", { name: t.shareLinkedIn }),
      ).toBeVisible();
      await page.getByRole("link", { name: entry.twinName }).click();
      await expect(page).toHaveURL(entry.twinArticle);
    });
  });
}

test("unknown, mismatched and cross-language paths show the branded 404", async ({
  page,
}) => {
  for (const [path, dict] of [
    ["/de/insights", de],
    ["/en/wissen", en],
    ["/de/wissen/gibt-es-nicht", de],
    ["/en/insights/does-not-exist", en],
    ["/de/wissen/what-is-local-ai", de],
    ["/en/insights/was-ist-lokale-ki", en],
    ["/de/insights/what-is-local-ai", de],
    ["/en/wissen/was-ist-lokale-ki", en],
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(
      page.getByRole("heading", { name: dict.notFound.title }),
      path,
    ).toBeVisible();
  }
});

test("unpublished files, assets and images are not reachable", async ({
  request,
}) => {
  for (const path of [
    "/content/knowledge/what-is-local-ai/de.md",
    "/knowledge-assets/what-is-local-ai/article.yaml",
    "/knowledge-assets/what-is-local-ai/unknown.png",
    "/knowledge-assets/what-is-local-ai/..%2Farticle.yaml",
    "/de/wissen/gibt-es-nicht/opengraph-image",
    "/en/wissen/was-ist-lokale-ki/opengraph-image",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("sitemap gives articles alternates and a modification date", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const block = xml
    .split("<url>")
    .find((part) => part.includes(`<loc>${SITE}${DE_ARTICLE}</loc>`))!;
  expect(block).toContain(`hreflang="en" href="${SITE}${EN_ARTICLE}"`);
  expect(block).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}/);
  expect(xml).not.toMatch(/fixture|draft|template/i);
});
