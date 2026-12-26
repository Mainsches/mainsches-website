import { expect, test } from "@playwright/test";
import { de } from "../../src/lib/i18n/dictionaries/de";
import { en } from "../../src/lib/i18n/dictionaries/en";

const LOCALES = [
  ["de", de, "/de/product", "/de/angebot", "/de/pilot-program"],
  ["en", en, "/en/product", "/en/services", "/en/pilot-program"],
] as const;

test.describe("home page", () => {
  for (const [locale, dict, productPath, servicesPath, pilotPath] of LOCALES) {
    test(`${locale}: hero states the brand vision`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const h1 = page.locator("h1");
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(
        `${dict.home.hero.titlePre} ${dict.home.hero.titleGold}`,
      );
      await expect(h1.locator(".text-gold")).toHaveText(
        dict.home.hero.titleGold,
      );
      await expect(page.getByText(dict.home.hero.eyebrow)).toBeVisible();
      await expect(page.getByText(dict.home.hero.lede)).toBeVisible();
    });

    test(`${locale}: both hero CTAs point to the right pages`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      const main = page.locator("main");
      await expect(
        main.getByRole("link", { name: dict.home.hero.ctaPrimary, exact: true }),
      ).toHaveAttribute("href", productPath);
      await expect(
        main.getByRole("link", {
          name: dict.home.hero.ctaSecondary,
          exact: true,
        }),
      ).toHaveAttribute("href", `${servicesPath}#local-ai`);
    });

    test(`${locale}: hero graphic keeps its description and four sources without a caption`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(`/${locale}`);
      const diagram = dict.home.heroDiagram;
      const figure = page.getByRole("figure", { name: diagram.ariaLabel });
      await expect(figure).toBeVisible();
      for (const label of [
        diagram.documents,
        diagram.emails,
        diagram.knowledge,
        diagram.businessData,
      ]) {
        await expect(figure.getByText(label, { exact: true })).toBeVisible();
      }
      await expect(
        figure.getByText(dict.nav.localAi, { exact: true }),
      ).toHaveCount(0);
    });

    test(`${locale}: Mainsches Hub follows right after local AI and holds the console`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      const headings = await page.locator("main h2").allTextContents();
      expect(headings.slice(0, 2)).toEqual([
        dict.home.localAi.title,
        dict.home.hub.title,
      ]);

      const hub = page.locator("#mainsches-hub");
      await expect(
        hub.getByRole("heading", { level: 2, name: dict.home.hub.title }),
      ).toBeVisible();
      await expect(hub.getByRole("tablist")).toBeVisible();
      await expect(hub.getByText(dict.common.conceptDemo)).toHaveCount(1);
      await expect(
        hub.getByRole("link", { name: dict.home.hub.pilotLink }),
      ).toHaveAttribute("href", pilotPath);
    });

    test(`${locale}: consulting section links to the local-AI offer`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      await expect(
        page
          .locator("main")
          .getByRole("link", { name: dict.home.consulting.cta, exact: true }),
      ).toHaveAttribute("href", `${servicesPath}#local-ai`);
      await expect(
        page
          .locator("main")
          .getByRole("link", { name: dict.home.consulting.allServicesLink }),
      ).toHaveAttribute("href", servicesPath);
    });

    test(`${locale}: header shows the Mainsches wordmark once`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      const logo = page.getByRole("link", { name: dict.nav.homeAria });
      await expect(logo).toHaveText(dict.common.brand);
    });
  }
});

const PUBLIC_ROUTES = [
  "/de",
  "/en",
  "/de/product",
  "/en/product",
  "/de/workflows",
  "/en/workflows",
  "/de/security",
  "/en/security",
  "/de/use-cases",
  "/en/use-cases",
  "/de/lokale-ki",
  "/en/local-ai",
  "/de/angebot",
  "/en/services",
  "/de/pilot-program",
  "/en/pilot-program",
  "/de/impressum",
  "/en/legal-notice",
  "/de/datenschutz",
  "/en/privacy",
];

test.describe("no technical vendor name in public output", () => {
  test("server HTML, metadata and JSON-LD of every route", async ({
    request,
  }) => {
    for (const path of PUBLIC_ROUTES) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      expect(await response.text(), path).not.toMatch(/n8n/i);
    }
  });

  test("every console scenario and workflow step after interaction", async ({
    page,
  }) => {
    for (const locale of ["de", "en"] as const) {
      const dict = locale === "de" ? de : en;
      await page.goto(`/${locale}`);
      const stepDelayMs = 650;
      for (const scenario of dict.home.console.scenarios) {
        const tab = page.getByRole("tab", { name: scenario.chip });
        await tab.click();
        await expect(tab).toHaveAttribute("aria-selected", "true");
        const panel = page.locator("#hub-console-panel");
        await expect(panel.getByText(scenario.decision)).toBeVisible({
          timeout: scenario.steps.length * stepDelayMs + 3_000,
        });
        expect(await page.locator("body").innerText()).not.toMatch(/n8n/i);
      }

      await page.goto(`/${locale}/workflows`);
      for (const step of dict.workflowsPage.flow.steps) {
        await page.getByRole("tab", { name: new RegExp(step.name) }).click();
        await expect(page.locator("#flow-panel")).toContainText(step.what);
        expect(await page.locator("body").innerText()).not.toMatch(/n8n/i);
      }
    }
  });

  test("sitemap and robots", async ({ request }) => {
    for (const path of ["/sitemap.xml", "/robots.txt"]) {
      expect(await (await request.get(path)).text(), path).not.toMatch(/n8n/i);
    }
  });
});
