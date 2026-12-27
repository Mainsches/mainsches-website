import { expect, test, type Page } from "@playwright/test";
import { de } from "../../src/lib/i18n/dictionaries/de";
import { en } from "../../src/lib/i18n/dictionaries/en";
import { CONTACT_EMAIL } from "../../src/lib/site";

const LOCALES = [
  ["de", de, "/de/angebot", "/de/lokale-ki"],
  ["en", en, "/en/services", "/en/local-ai"],
] as const;

type Dict = typeof de | typeof en;

const primaryNav = (page: Page, dict: Dict) =>
  page.getByRole("navigation", { name: dict.nav.ariaPrimary });

const hubTrigger = (page: Page, dict: Dict) =>
  primaryNav(page, dict).getByRole("button", {
    name: dict.nav.product,
    exact: true,
  });

const hubTargets = (locale: string, dict: Dict): [string, string][] => [
  [dict.nav.productOverview, `/${locale}/product`],
  [dict.nav.workflows, `/${locale}/workflows`],
  [dict.nav.security, `/${locale}/security`],
  [dict.nav.useCases, `/${locale}/use-cases`],
];

/** The heading is on screen and not covered by the sticky header. */
async function expectLocalAiSection(page: Page, dict: Dict) {
  const heading = page
    .locator("#local-ai")
    .getByRole("heading", { level: 2, name: dict.home.localAi.title });
  await expect(async () => {
    const headerBottom = await page
      .locator("header")
      .evaluate((element) => element.getBoundingClientRect().bottom);
    const top = await heading.evaluate(
      (element) => element.getBoundingClientRect().top,
    );
    expect(top).toBeGreaterThanOrEqual(headerBottom);
    expect(top).toBeLessThan(headerBottom + 200);
  }).toPass({ timeout: 5000 });
  await expect(heading).toBeVisible();
}

test.describe("primary navigation (desktop)", () => {
  for (const [locale, dict, servicesPath, localAiPath] of LOCALES) {
    test(`${locale}: all nav links reach their pages`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const nav = primaryNav(page, dict);
      const trigger = hubTrigger(page, dict);

      for (const [label, url] of hubTargets(locale, dict)) {
        await trigger.click();
        await nav.getByRole("link", { name: label, exact: true }).click();
        await expect(page).toHaveURL(url);
        await expect(page.locator("h1")).toBeVisible();
        await expect(trigger).toHaveAttribute("aria-expanded", "false");

        await trigger.click();
        await expect(
          nav.getByRole("link", { name: label, exact: true }),
        ).toHaveAttribute("aria-current", "page");
        await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
        await page.keyboard.press("Escape");
      }

      for (const [label, url] of [
        [dict.nav.localAi, localAiPath],
        [dict.nav.knowledge, locale === "de" ? "/de/wissen" : "/en/insights"],
        [dict.nav.services, servicesPath],
        [dict.nav.pilot, `/${locale}/pilot-program`],
      ] as const) {
        const link = nav.getByRole("link", { name: label, exact: true });
        await link.click();
        await expect(page).toHaveURL(url);
        await expect(page.locator("h1")).toBeVisible();
        await expect(link).toHaveAttribute("aria-current", "page");
      }
    });

    test(`${locale}: shows the five entries in order`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const nav = primaryNav(page, dict);
      expect(
        await nav.locator(":scope > ul > li > :is(a, button)").allTextContents(),
      ).toEqual([
        dict.nav.product,
        dict.nav.localAi,
        dict.nav.knowledge,
        dict.nav.services,
        dict.nav.pilot,
      ]);
      await expect(nav.locator("[aria-current]")).toHaveCount(0);
    });

    test(`${locale}: existing deep links still open the home local-AI section`, async ({
      page,
    }) => {
      await page.goto(`/${locale}#local-ai`);
      await expect(page).toHaveURL(`/${locale}#local-ai`);
      await expectLocalAiSection(page, dict);
    });
  }

  test("the product group works with the keyboard alone", async ({ page }) => {
    await page.goto("/de");
    const nav = primaryNav(page, de);
    const trigger = hubTrigger(page, de);
    const overview = nav.getByRole("link", { name: de.nav.productOverview });
    const localAi = nav.getByRole("link", { name: de.nav.localAi, exact: true });

    // Closed links are skipped.
    await trigger.focus();
    await page.keyboard.press("Tab");
    await expect(localAi).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(trigger).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Space");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Space");
    await expect(overview).toBeVisible();
    const panelId = await trigger.getAttribute("aria-controls");
    await expect(page.locator(`[id="${panelId}"]`)).toBeVisible();

    for (const [label] of hubTargets("de", de)) {
      await page.keyboard.press("Tab");
      await expect(
        nav.getByRole("link", { name: label, exact: true }),
      ).toBeFocused();
    }
    await page.keyboard.press("Escape");
    await expect(overview).toBeHidden();
    await expect(trigger).toBeFocused();

    // Moving focus out in either direction closes the group.
    await page.keyboard.press("Enter");
    await page.keyboard.press("Shift+Tab");
    await expect(overview).toBeHidden();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    for (let i = 0; i < 5; i += 1) await page.keyboard.press("Tab");
    await expect(localAi).toBeFocused();
    await expect(overview).toBeHidden();
  });

  test("an outside click closes the group and keeps its own focus", async ({
    page,
  }) => {
    await page.goto("/en");
    const trigger = hubTrigger(page, en);
    await trigger.hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await page.locator("h1").click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).not.toBeFocused();

    const tab = page.getByRole("tab").nth(1);
    await tab.scrollIntoViewIfNeeded();
    await trigger.click();
    await tab.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(tab).toBeFocused();
  });

  test("opening the group moves nothing and stays inside the viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/de");
    const boxes = () =>
      page.evaluate(() =>
        ["header", "h1", "figure"].map((selector) => {
          const box = document.querySelector(selector)!.getBoundingClientRect();
          return [box.x, box.y, box.width, box.height];
        }),
      );
    const before = await boxes();
    await hubTrigger(page, de).click();
    const last = primaryNav(page, de).getByRole("link", {
      name: de.nav.useCases,
    });
    await expect(last).toBeInViewport({ ratio: 1 });
    expect(await boxes()).toEqual(before);
    // A trial click fails if anything covers the link.
    await last.click({ trial: true });
  });

  test("browser history and layout changes leave no open group behind", async ({
    page,
  }) => {
    await page.goto("/en/product");
    await primaryNav(page, en)
      .getByRole("link", { name: en.nav.services, exact: true })
      .click();
    await expect(page).toHaveURL("/en/services");
    const trigger = hubTrigger(page, en);
    await trigger.click();
    await page.goBack();
    await expect(page).toHaveURL("/en/product");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await page.setViewportSize({ width: 800, height: 900 });
    await expect(trigger).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("the logo returns to the localized home page", async ({ page }) => {
    await page.goto("/de/security");
    await page.getByRole("link", { name: de.nav.homeAria }).click();
    await expect(page).toHaveURL("/de");
  });
});

test.describe("language switcher", () => {
  test("keeps the current subpage when switching to German", async ({
    page,
  }) => {
    await page.goto("/en/product");
    await page.getByRole("link", { name: "Deutsch" }).click();
    await expect(page).toHaveURL("/de/product");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
  });

  test("maps localized legal slugs to their twin", async ({ page }) => {
    await page.goto("/de/impressum");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/en/legal-notice");
  });

  test("maps localized services slugs to their twin", async ({ page }) => {
    await page.goto("/de/angebot");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/en/services");
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens as a dialog, navigates, and closes", async ({ page }) => {
    await page.goto("/en");

    await page.getByRole("button", { name: en.common.menuOpen }).click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: en.nav.product }).click();
    await dialog.getByRole("link", { name: en.nav.security }).click();
    await expect(page).toHaveURL("/en/security");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("closes with the Escape key", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: en.common.menuOpen }).click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  for (const [locale, dict, servicesPath, localAiPath] of LOCALES) {
    test(`${locale}: every entry reaches its page`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const dialog = page.locator("dialog[open]");
      const openMenu = () =>
        page.getByRole("button", { name: dict.common.menuOpen }).click();
      const group = dialog.getByRole("button", { name: dict.nav.product });

      for (const [label, url] of hubTargets(locale, dict)) {
        await openMenu();
        // Expanded already when the menu opens on a Hub subpage.
        const onSubpage = page.url().split("/").length > 4;
        await expect(group).toHaveAttribute("aria-expanded", String(onSubpage));
        if (!onSubpage) await group.click();
        await Promise.all([
          page.waitForURL(url),
          dialog.getByRole("link", { name: label, exact: true }).click(),
        ]);
        await expect(page.locator("dialog[open]")).toHaveCount(0);
      }
      await openMenu();
      await expect(
        dialog.getByRole("link", { name: dict.nav.useCases, exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await dialog
        .getByRole("link", { name: dict.nav.services, exact: true })
        .click();
      await expect(page).toHaveURL(servicesPath);
      await openMenu();
      await expect(group).toHaveAttribute("aria-expanded", "false");
      await dialog
        .getByRole("link", { name: dict.nav.pilot, exact: true })
        .click();
      await expect(page).toHaveURL(`/${locale}/pilot-program`);
    });

    test(`${locale}: local AI opens its page and is marked as current`, async ({
      page,
    }) => {
      await page.goto(`/${locale}/workflows`);
      const dialog = page.locator("dialog[open]");
      const link = dialog.getByRole("link", {
        name: dict.nav.localAi,
        exact: true,
      });
      await page.getByRole("button", { name: dict.common.menuOpen }).click();
      await link.click();
      await expect(dialog).toHaveCount(0);
      await expect(page).toHaveURL(localAiPath);
      await page.getByRole("button", { name: dict.common.menuOpen }).click();
      await expect(link).toHaveAttribute("aria-current", "page");
    });

    test(`${locale}: existing deep links reach the home section on mobile`, async ({
      page,
    }) => {
      await page.goto(`/${locale}#local-ai`);
      await expectLocalAiSection(page, dict);
    });
  }

  test("Escape closes the group first, then the menu, and restores focus", async ({
    page,
  }) => {
    await page.goto("/de/security");
    const menuButton = page.getByRole("button", { name: de.common.menuOpen });
    await menuButton.click();
    const dialog = page.locator("dialog[open]");
    const group = dialog.getByRole("button", { name: de.nav.product });
    await expect(group).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(group).toHaveAttribute("aria-expanded", "false");
    await expect(group).toBeFocused();
    await expect(
      dialog.getByRole("link", { name: de.nav.security }),
    ).toBeHidden();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(menuButton).toBeFocused();
  });

  test("scroll lock is released on close and when the desktop layout takes over", async ({
    page,
  }) => {
    await page.goto("/en");
    const overflow = () =>
      page.evaluate(() => getComputedStyle(document.documentElement).overflowY);
    const initial = await overflow();
    const menuButton = page.getByRole("button", { name: en.common.menuOpen });

    await menuButton.click();
    expect(await overflow()).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect.poll(overflow).toBe(initial);

    await menuButton.click();
    await page.setViewportSize({ width: 1280, height: 844 });
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect.poll(overflow).toBe(initial);
    // The page is interactive again.
    await hubTrigger(page, en).click();
    await expect(hubTrigger(page, en)).toHaveAttribute("aria-expanded", "true");
  });

  test("switching language in the menu keeps the page and closes the menu", async ({
    page,
  }) => {
    await page.goto("/de/angebot");
    await page.getByRole("button", { name: de.common.menuOpen }).click();
    await page
      .locator("dialog[open]")
      .getByRole("link", { name: "English" })
      .click();
    await expect(page).toHaveURL("/en/services");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });
});

test.describe("footer and external links", () => {
  test("footer keeps direct links to every Hub subpage", async ({ page }) => {
    for (const [locale, dict] of LOCALES) {
      await page.goto(`/${locale}`);
      const footer = page.getByRole("contentinfo");
      for (const [label, href] of [
        [dict.nav.product, `/${locale}/product`],
        ...hubTargets(locale, dict).slice(1),
      ] as [string, string][]) {
        await expect(
          footer.getByRole("link", { name: label, exact: true }),
        ).toHaveAttribute("href", href);
      }
    }
  });

  test("footer links to services in both locales", async ({ page }) => {
    await page.goto("/de");
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: de.nav.services, exact: true }),
    ).toHaveAttribute("href", "/de/angebot");

    await page.goto("/en");
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: en.nav.services, exact: true }),
    ).toHaveAttribute("href", "/en/services");
  });

  test("footer links to legal pages", async ({ page }) => {
    await page.goto("/de");
    const footer = page.getByRole("contentinfo");
    await expect(
      footer.getByRole("link", { name: de.footer.impressum }),
    ).toHaveAttribute("href", "/de/impressum");
    await expect(
      footer.getByRole("link", { name: de.footer.privacy }),
    ).toHaveAttribute("href", "/de/datenschutz");
  });

  test("footer links to the public LinkedIn company profile", async ({
    page,
  }) => {
    const cases = [
      { path: "/de", label: de.footer.linkedinAria },
      { path: "/en", label: en.footer.linkedinAria },
    ];
    for (const { path, label } of cases) {
      await page.goto(path);
      const link = page
        .getByRole("contentinfo")
        .getByRole("link", { name: label });
      await expect(link, path).toHaveAttribute(
        "href",
        "https://www.linkedin.com/company/136038044/",
      );
      await expect(link, path).toHaveAttribute("target", "_blank");
      await expect(link, path).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  test("the LinkedIn link is keyboard reachable with a visible focus", async ({
    page,
  }) => {
    await page.goto("/en");
    const footer = page.getByRole("contentinfo");

    // Reach the link via a real keystroke so :focus-visible applies.
    await footer.getByRole("link", { name: CONTACT_EMAIL }).focus();
    await page.keyboard.press("Tab");

    const link = footer.getByRole("link", { name: en.footer.linkedinAria });
    await expect(link).toBeFocused();
    const outlineStyle = await link.evaluate(
      (element) => window.getComputedStyle(element).outlineStyle,
    );
    expect(outlineStyle).not.toBe("none");
  });

  test("other products keep their verified external targets", async ({
    page,
  }) => {
    await page.goto("/en");
    const section = page.locator("#other-products");
    await expect(section).toBeVisible();

    const swipesort = section.getByRole("link", {
      name: new RegExp(en.home.otherProducts.swipeSortCta),
    });
    await expect(swipesort).toHaveAttribute(
      "href",
      /play\.google\.com|swipesort/,
    );

    const idradar = section.getByRole("link", {
      name: new RegExp(en.home.otherProducts.idRadarCta),
    });
    await expect(idradar).toHaveAttribute("href", /idradar\.ch/);
  });

  test("every external link opens safely", async ({ page }) => {
    await page.goto("/en");
    const external = await page
      .locator('a[target="_blank"]')
      .evaluateAll((links) =>
        links.map((link) => ({
          href: link.getAttribute("href"),
          rel: link.getAttribute("rel") ?? "",
        })),
      );
    expect(external.length).toBeGreaterThan(0);
    for (const link of external) {
      expect(link.rel, `${link.href}`).toContain("noopener");
    }
  });
});

test.describe("keyboard access", () => {
  test("skip link is the first focusable element and works", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: en.common.skipToContent });
    await expect(skipLink).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main/);
  });

  test("interactive elements show a visible focus indicator", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.keyboard.press("Tab"); // skip link
    await page.keyboard.press("Tab"); // logo

    const outline = await page.evaluate(() => {
      const active = document.activeElement;
      if (!active) return "";
      return window.getComputedStyle(active).outlineStyle;
    });
    expect(outline).not.toBe("none");
  });
});
