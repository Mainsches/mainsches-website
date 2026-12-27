import { expect, test, type Page } from "@playwright/test";
import { de } from "../../src/lib/i18n/dictionaries/de";
import { en } from "../../src/lib/i18n/dictionaries/en";

const scenarios = en.home.console.scenarios;
const firstStep = (index: number) => scenarios[index]!.steps[0]!.text;
const lastStep = (index: number) => scenarios[index]!.steps.at(-1)!.text;

const consolePanel = (page: Page) => page.locator("#hub-console-panel");

test.describe("hub console", () => {
  test("plays the five-step sequence for the default scenario", async ({
    page,
  }) => {
    await page.goto("/en");
    const panel = consolePanel(page);

    await expect(panel.getByText(firstStep(0))).toBeVisible();
    // The result appears after the controlled sequence (~2.6 s).
    await expect(panel.getByText(lastStep(0))).toBeVisible({ timeout: 10_000 });
    await expect(panel.getByText(scenarios[0]!.decision)).toBeVisible();
  });

  test("switching scenarios restarts the controlled sequence", async ({
    page,
  }) => {
    await page.goto("/en");
    const second = scenarios[1]!;
    const panel = consolePanel(page);

    await page.getByRole("tab", { name: second.chip }).click();
    await expect(page.getByRole("tab", { name: second.chip })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(panel.getByText(firstStep(1))).toBeVisible();
    await expect(panel.getByText(lastStep(1))).toBeVisible({
      timeout: 10_000,
    });
  });

  test("replay restarts the sequence", async ({ page }) => {
    await page.goto("/en");
    const panel = consolePanel(page);
    await expect(panel.getByText(lastStep(0))).toBeVisible({ timeout: 10_000 });

    await page
      .getByRole("button", { name: en.home.console.replay })
      .click();
    await expect(panel.getByText(lastStep(0))).toBeHidden();
    await expect(panel.getByText(lastStep(0))).toBeVisible({ timeout: 10_000 });
  });

  test("scenario chips support arrow-key navigation", async ({ page }) => {
    await page.goto("/en");
    const firstTab = page.getByRole("tab", { name: scenarios[0]!.chip });
    await firstTab.focus();
    await page.keyboard.press("ArrowDown");

    await expect(
      page.getByRole("tab", { name: scenarios[1]!.chip }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(consolePanel(page).getByText(firstStep(1))).toBeVisible();
  });

  test("German console is fully localized", async ({ page }) => {
    await page.goto("/de");
    const first = de.home.console.scenarios[0]!;
    const panel = consolePanel(page);
    await expect(panel.getByText(first.steps[0]!.text)).toBeVisible();
    await expect(panel.getByText(first.steps.at(-1)!.text)).toBeVisible({
      timeout: 10_000,
    });
    await expect(panel.getByText(first.decision)).toBeVisible();
  });
});

test.describe("workflow explorer", () => {
  test("clicking a step explains what/why/benefit", async ({ page }) => {
    await page.goto("/en/workflows");
    const scope = en.workflowsPage.flow.steps[2]!;

    await page.getByRole("tab", { name: new RegExp(scope.name) }).click();

    const panel = page.locator("#flow-panel");
    await expect(panel).toContainText(scope.what);
    await expect(panel).toContainText(scope.why);
    await expect(panel).toContainText(scope.benefit);
  });

  test("all six steps are reachable", async ({ page }) => {
    await page.goto("/en/workflows");
    for (const step of en.workflowsPage.flow.steps) {
      await page.getByRole("tab", { name: new RegExp(step.name) }).click();
      await expect(page.locator("#flow-panel")).toContainText(step.what);
    }
  });
});

test.describe("use-case switcher", () => {
  test("switches cases without a page reload", async ({ page }) => {
    await page.goto("/en/use-cases");
    const second = en.useCasesPage.switcher.cases[1]!;

    await page
      .getByRole("tab", { name: new RegExp(second.title) })
      .click();

    await expect(page.locator("#usecase-panel")).toContainText(second.summary);
    // Same document — no reload happened.
    expect(page.url()).toContain("/en/use-cases");
  });

  test("shows the three public use cases without a planned quotations entry", async ({
    page,
  }) => {
    await page.goto("/en/use-cases");
    await expect(page.getByRole("tab")).toHaveCount(3);
    await expect(
      page.getByRole("tab", { name: /Quotes & QR invoices/i }),
    ).toHaveCount(0);
    await expect(page.getByText(en.common.inDevelopment)).toHaveCount(0);
    await expect(page.getByText(en.useCasesPage.heroLede)).toBeVisible();

    await page.goto("/de/use-cases");
    await expect(page.getByRole("tab")).toHaveCount(3);
    await expect(
      page.getByRole("tab", { name: /Offerten & QR-Rechnungen/i }),
    ).toHaveCount(0);
    await expect(page.getByText(de.common.inDevelopment)).toHaveCount(0);
    await expect(page.getByText(de.useCasesPage.heroLede)).toBeVisible();
  });

  for (const [locale, dict] of [
    ["de", de],
    ["en", en],
  ] as const) {
    test(`${locale}: one introduction leads straight to the selection`, async ({
      page,
    }) => {
      await page.goto(`/${locale}/use-cases`);
      const main = page.locator("main");
      await expect(main.locator("h1")).toHaveCount(1);
      await expect(main.locator("h1")).toHaveText(dict.useCasesPage.heroTitle);
      await expect(main.locator(".section-label")).toHaveCount(1);
      await expect(
        main.getByRole("tablist", {
          name: dict.useCasesPage.switcher.tabsLabel,
        }),
      ).toBeVisible();
      await expect(
        main.getByRole("link", { name: dict.useCasesPage.cta }),
      ).toHaveAttribute("href", `/${locale}/pilot-program`);
      await expect(
        main.getByRole("link", { name: dict.useCasesPage.productLink }),
      ).toHaveAttribute("href", `/${locale}/product`);
    });
  }
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("console shows the full sequence without animation", async ({
    page,
  }) => {
    await page.goto("/en");
    const panel = consolePanel(page);
    // All five steps and the decision render immediately — no timers.
    await expect(panel.getByText(lastStep(0))).toBeVisible({ timeout: 3000 });
    await expect(panel.getByText(firstStep(0))).toBeVisible();
    await expect(panel.getByText(scenarios[0]!.decision)).toBeVisible();
  });
});

test.describe("console and hydration health", () => {
  for (const path of [
    "/en",
    "/de",
    "/en/product",
    "/en/workflows",
    "/en/use-cases",
    "/en/pilot-program",
    "/de/angebot",
    "/en/services",
  ]) {
    test(`no console errors on ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(String(error)));

      await page.goto(path);
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });
  }

  test("no console errors while interacting with the console", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(String(error)));

    await page.goto("/en");
    await page.getByRole("tab", { name: scenarios[1]!.chip }).click();
    await page.getByRole("tab", { name: scenarios[2]!.chip }).click();
    await expect(consolePanel(page).getByText(firstStep(2))).toBeVisible();
    expect(errors).toEqual([]);
  });
});
