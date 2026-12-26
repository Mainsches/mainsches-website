import { expect, test, type Page } from "@playwright/test";
import { de } from "../../src/lib/i18n/dictionaries/de";
import { en } from "../../src/lib/i18n/dictionaries/en";
import { localAiDe } from "../../src/lib/localAi/content/de";
import { localAiEn } from "../../src/lib/localAi/content/en";

const SITE = "https://mainsches.com";
const LOCALES = [
  {
    locale: "de",
    dict: de,
    page: localAiDe,
    path: "/de/lokale-ki",
    twin: "/en/local-ai",
    twinName: "English",
    consulting: "/de/angebot#local-ai",
    ogLocale: "de_CH",
  },
  {
    locale: "en",
    dict: en,
    page: localAiEn,
    path: "/en/local-ai",
    twin: "/de/lokale-ki",
    twinName: "Deutsch",
    consulting: "/en/services#local-ai",
    ogLocale: "en_US",
  },
] as const;

type Copy = (typeof LOCALES)[number]["page"]["assessment"];

const assessment = (page: Page) => page.locator("#assessment");

async function answer(page: Page, copy: Copy, labels: string[], last = false) {
  const section = assessment(page);
  for (const label of labels) {
    await section.getByText(label, { exact: true }).click();
  }
  await section
    .getByRole("button", { name: last ? copy.showResult : copy.next })
    .click();
}

/** Particularly sensitive data, large team, performance wanted. */
async function completeSensitiveTeam(page: Page, copy: Copy) {
  const q = copy.questions;
  await answer(page, copy, [
    q.applications.options.documents.label,
    q.applications.options.email.label,
  ]);
  await answer(page, copy, [q.sensitivity.options.sensitive.label]);
  await answer(page, copy, [q.infrastructure.options.server.label]);
  await answer(page, copy, [q.users.options.many.label]);
  await answer(page, copy, [q.priorities.options.performance.label]);
  await answer(page, copy, [q.aiStage.options.improveWorkflows.label], true);
}

for (const entry of LOCALES) {
  const { locale, dict, page: copy, path, twin, consulting } = entry;

  test.describe(`${locale}: local AI page`, () => {
    test("metadata, canonical, hreflang and one h1", async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(dict.meta.localAi.title);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(
        copy.hero.titleLines.join(" "),
      );
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        dict.meta.localAi.description,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE}${path}`,
      );
      for (const [lang, href] of [
        ["de", "/de/lokale-ki"],
        ["en", "/en/local-ai"],
        ["x-default", "/en/local-ai"],
      ]) {
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${lang}"]`),
        ).toHaveAttribute("href", `${SITE}${href}`);
      }
      for (const [property, content] of [
        ["og:locale", entry.ogLocale],
        ["og:url", `${SITE}${path}`],
        ["og:title", dict.meta.localAi.title],
      ]) {
        await expect(
          page.locator(`meta[property="${property}"]`),
        ).toHaveAttribute("content", content!);
      }
      const image = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      expect(image).toContain(`${SITE}${path}/opengraph-image`);
      const rendered = await page.request.get(image!.replace(SITE, ""));
      expect(rendered.headers()["content-type"]).toBe("image/png");
    });

    test("substantive content and matching JSON-LD are in the server HTML", async ({
      request,
    }) => {
      const html = await (await request.get(path)).text();
      const visible = html
        .replace(/<script[\s\S]*?<\/script>/g, "")
        .replaceAll("&#x27;", "'")
        .replaceAll("&amp;", "&");
      for (const text of [
        copy.definition.lead,
        ...copy.definition.blocks.map((block) => block.body),
        ...copy.comparison.rows.flatMap((row) => [row.local, row.cloud]),
        copy.comparison.hybrid.body,
        ...copy.applications.items.flatMap((i) => [
          i.problem,
          i.process,
          i.outcome,
        ]),
        ...copy.hardware.steps.map((step) => step.tasks),
        ...copy.faq.items.map((item) => item.answer),
      ]) {
        expect(visible).toContain(text);
      }

      const nodes = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].flatMap((match) => JSON.parse(match[1]!)["@graph"]);
      expect(nodes.map((node) => node["@type"]).sort()).toEqual([
        "BreadcrumbList",
        "FAQPage",
        "Organization",
        "SoftwareApplication",
        "WebSite",
      ]);
      const faq = nodes.find((node) => node["@type"] === "FAQPage");
      expect(
        faq.mainEntity.map((entity: { name: string }) => entity.name),
      ).toEqual(copy.faq.items.map((item) => item.question));

      expect(html).not.toMatch(/n8n|ollama|qwen|embedding|\bRAG\b/i);
    });

    test("language switch, hero links and contextual links", async ({
      page,
    }) => {
      await page.goto(path);
      const main = page.locator("main");
      for (const [name, href] of [
        [copy.hero.ctaPrimary, "#assessment"],
        [copy.hero.ctaSecondary, consulting],
        [copy.expertise.hubLink, `/${locale}/product`],
        [copy.expertise.useCasesLink, `/${locale}/use-cases`],
        [copy.expertise.servicesLink, consulting.split("#")[0]!],
        [copy.closing.cta, consulting],
      ] as const) {
        await expect(
          main.getByRole("link", { name, exact: true }),
        ).toHaveAttribute("href", href);
      }

      const start = main.getByRole("link", { name: copy.hero.ctaPrimary });
      const heading = main.getByRole("heading", { name: copy.assessment.title });
      for (let i = 0; i < 2; i += 1) {
        await start.click();
        await expect(heading).toBeInViewport({ ratio: 1 });
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: "instant" }),
        );
      }

      await page.getByRole("link", { name: entry.twinName }).click();
      await expect(page).toHaveURL(new RegExp(`${twin}$`));
    });

    test("consulting link lands on the local-AI offer", async ({ page }) => {
      await page.goto(path);
      await page
        .locator("main")
        .getByRole("link", { name: copy.hero.ctaSecondary, exact: true })
        .click();
      await expect(page).toHaveURL(consulting);
      await expect(page.locator("#local-ai")).toBeInViewport();
    });

    test("home and footer link to the page", async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(
        page
          .locator("#local-ai")
          .getByRole("link", { name: dict.home.localAi.pageLink }),
      ).toHaveAttribute("href", path);
      await expect(
        page
          .getByRole("contentinfo")
          .getByRole("link", { name: dict.nav.localAi, exact: true }),
      ).toHaveAttribute("href", path);
    });

    test("assessment: selection, back, conflict result, edit and restart", async ({
      page,
    }) => {
      const a = copy.assessment;
      const q = a.questions;
      await page.goto(path);
      const section = assessment(page);

      await section.getByRole("button", { name: a.next }).click();
      await expect(section.getByRole("alert")).toHaveText(a.missing);

      await answer(page, a, [
        q.applications.options.documents.label,
        q.applications.options.email.label,
      ]);
      await expect(
        section.getByRole("heading", { name: q.sensitivity.question }),
      ).toBeFocused();
      await section.getByRole("button", { name: a.back }).click();
      await expect(section.getByRole("checkbox", { checked: true })).toHaveCount(
        2,
      );
      await section.getByRole("button", { name: a.next }).click();

      await answer(page, a, [q.sensitivity.options.sensitive.label]);
      await answer(page, a, [q.infrastructure.options.server.label]);
      await answer(page, a, [q.users.options.many.label]);
      await answer(page, a, [q.priorities.options.performance.label]);
      await answer(page, a, [q.aiStage.options.ownInfrastructure.label], true);

      const r = a.result;
      await expect(
        section.getByRole("heading", { name: r.headlines.integrationSetup }),
      ).toBeFocused();
      await expect(section.getByRole("status")).toContainText(
        r.headlines.integrationSetup,
      );
      for (const text of [
        r.conclusions.centralCapacity,
        r.useCases.documents,
        r.useCases.email,
      ]) {
        await expect(section.getByText(text)).toBeVisible();
      }
      await expect(
        section.getByText(r.considerations.sensitiveData.title).first(),
      ).toBeVisible();
      await expect(section.getByText(r.useCases.automation)).toHaveCount(0);
      await section.getByRole("button", { name: r.serviceCtas.localAiIntegration }).click();
      await expect(page.locator("dialog[open]")).toBeVisible();
      await page.keyboard.press("Escape");

      await section.getByRole("button", { name: r.edit }).click();
      await expect(
        section.getByRole("heading", { name: q.aiStage.question }),
      ).toBeVisible();
      await section.getByRole("button", { name: a.showResult }).click();
      await section.getByRole("button", { name: r.restart }).click();
      await expect(
        section.getByRole("heading", { name: q.applications.question }),
      ).toBeFocused();
      await expect(section.getByRole("checkbox", { checked: true })).toHaveCount(
        0,
      );
    });

    test("FAQ answers open with mouse and keyboard", async ({ page }) => {
      await page.goto(path);
      const item = copy.faq.items[1]!;
      const summary = page.locator("details summary", {
        hasText: item.question,
      });
      const text = page.getByText(item.answer, { exact: true });
      await expect(text).toBeHidden();
      await summary.click();
      await expect(text).toBeVisible();
      await summary.press("Enter");
      await expect(text).toBeHidden();
    });
  });
}

test("slugs are locale-guarded", async ({ request }) => {
  for (const path of ["/en/lokale-ki", "/de/local-ai"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test.describe("different answers lead to different recommendations", () => {
  const a = localAiEn.assessment;
  const q = a.questions;
  const o = {
    docs: q.applications.options.documents.label,
    exploring: q.applications.options.exploring.label,
    public: q.sensitivity.options.public.label,
    internal: q.sensitivity.options.internal.label,
    office: q.infrastructure.options.office.label,
    unknown: q.infrastructure.options.unknown.label,
    one: q.users.options.one.label,
    few: q.users.options.few.label,
    team: q.users.options.team.label,
    control: q.priorities.options.control.label,
    performance: q.priorities.options.performance.label,
    stage: q.aiStage.options.usingApps.label,
    exploringStage: q.aiStage.options.firstTime.label,
  };
  const cases = [
    [[o.docs, o.internal, o.office, o.one, o.control, o.stage], "workstation"],
    [[o.docs, o.internal, o.office, o.few, o.control, o.stage], "workstation"],
    [
      [o.docs, o.public, o.office, o.team, o.performance, o.stage],
      "hybrid",
    ],
    [[o.docs, o.public, o.unknown, o.one, o.performance, o.stage], "workstation"],
    [
      [o.exploring, o.public, o.office, o.one, o.control, o.exploringStage],
      "feasibility",
    ],
  ] as const;

  for (const [labels, recommendation] of cases) {
    test(`${recommendation}: ${labels.join(" / ")}`, async ({ page }) => {
      await page.goto("/en/local-ai");
      for (const [index, label] of labels.entries()) {
        await answer(page, a, [label], index === labels.length - 1);
      }
      await expect(
        assessment(page).locator(`[data-recommendation="${recommendation}"]`),
      ).toBeVisible();
    });
  }
});

test("the assessment works with the keyboard alone", async ({ page }) => {
  const a = localAiDe.assessment;
  await page.goto("/de/lokale-ki");
  const section = assessment(page);
  await section.getByRole("checkbox").first().focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(section.getByRole("checkbox", { checked: true })).toHaveCount(2);

  await section.getByRole("button", { name: a.next }).focus();
  await page.keyboard.press("Enter");

  await expect(
    section.getByRole("heading", { name: a.questions.sensitivity.question }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await expect(section.getByRole("radio").nth(1)).toBeChecked();
  // Arrow keys select but never navigate.
  await expect(
    section.getByRole("heading", { name: a.questions.sensitivity.question }),
  ).toBeVisible();
});

test("training intent preselects starter courses in the enquiry modal", async ({
  page,
}) => {
  const a = localAiDe.assessment;
  const q = a.questions;
  await page.goto("/de/lokale-ki#assessment");
  await answer(page, a, [q.applications.options.documents.label]);
  await answer(page, a, [q.sensitivity.options.internal.label]);
  await answer(page, a, [q.infrastructure.options.office.label]);
  await answer(page, a, [q.users.options.one.label]);
  await answer(page, a, [q.priorities.options.costs.label]);
  await answer(page, a, [q.aiStage.options.training.label], true);
  await page
    .getByRole("button", { name: a.result.serviceCtas.starterCourses })
    .click();
  await expect(page.locator("dialog[open]")).toBeVisible();
  await expect(
    page.locator("dialog").getByLabel(de.servicesPage.form.interest),
  ).toHaveValue("starterCourses");
});

test("answers are neither stored nor transmitted and vanish on reload", async ({
  page,
  context,
}) => {
  await page.goto("/en/local-ai", { waitUntil: "networkidle" });
  // Bring lazy link prefetches forward so that only the assessment remains.
  await assessment(page).scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");

  const requests: { method: string; url: string; body: string | null }[] = [];
  page.on("request", (request) =>
    requests.push({
      method: request.method(),
      url: request.url(),
      body: request.postData(),
    }),
  );
  const url = page.url();
  await completeSensitiveTeam(page, localAiEn.assessment);
  await expect(
    page.getByText(localAiEn.assessment.result.conclusions.centralCapacity),
  ).toBeVisible();

  // Next.js may prefetch linked pages; nothing may carry data.
  for (const request of requests) {
    expect(request.method, request.url).toBe("GET");
    expect(request.body, request.url).toBeNull();
    expect(new URL(request.url).pathname).not.toMatch(/^\/api\//);
    expect(request.url).not.toMatch(/sensitive|performance|documents|many/i);
  }
  expect(page.url()).toBe(url);
  expect(
    await page.evaluate(() => [
      localStorage.length,
      sessionStorage.length,
      document.cookie,
    ]),
  ).toEqual([0, 0, ""]);
  expect(await context.cookies()).toEqual([]);

  await page.reload();
  await expect(
    assessment(page).getByRole("checkbox", { checked: true }),
  ).toHaveCount(0);
});

test("application examples open one at a time", async ({ page }) => {
  await page.goto("/de/lokale-ki");
  const section = page.locator("#applications");
  const [first, second] = localAiDe.applications.items;
  await expect(section.getByText(first!.outcome)).toBeVisible();
  const trigger = section.getByRole("button", { name: second!.title });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(section.getByText(second!.outcome)).toBeVisible();
  await expect(section.getByText(first!.outcome)).toBeHidden();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("comparison, all applications and FAQ stay accessible", async ({
    page,
  }) => {
    await page.goto("/en/local-ai");
    const table = page.getByRole("table", {
      name: localAiEn.comparison.caption,
    });
    await expect(table.getByRole("row")).toHaveCount(10);
    for (const row of localAiEn.comparison.rows) {
      await expect(table.getByText(row.cloud)).toBeVisible();
    }
    for (const item of localAiEn.applications.items) {
      await expect(page.getByText(item.outcome)).toBeVisible();
    }
    const faq = localAiEn.faq.items[0]!;
    await page.locator("details summary", { hasText: faq.question }).click();
    await expect(page.getByText(faq.answer)).toBeVisible();
    // Playwright's text search skips <noscript>, so address the hint directly.
    const hint = page.locator("#assessment noscript p");
    await expect(hint).toBeVisible();
    await expect(hint).toContainText(localAiEn.assessment.noScript);
    await expect(hint.locator("a")).toHaveText(
      localAiEn.assessment.noScriptCta,
    );
  });
});

for (const { path, page: copy } of LOCALES) {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    test(`no horizontal overflow on ${path} at ${width}px, from first question to result`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = () =>
        page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth - root.clientWidth;
        });
      expect(await overflow(), `${path} @ ${width}`).toBeLessThanOrEqual(0);
      await completeSensitiveTeam(page, copy.assessment);
      await expect(
        page.getByRole("button", { name: copy.assessment.result.restart }),
      ).toBeVisible();
      expect(await overflow(), `${path} result @ ${width}`).toBeLessThanOrEqual(
        0,
      );
    });
  }
}

test("reduced motion shows the hero visual without moving light", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/local-ai");
  await expect(
    page.getByRole("figure", { name: localAiEn.hero.diagram.ariaLabel }),
  ).toBeVisible();
  for (const pulse of await page.locator("figure .animate-flow").all()) {
    await expect(pulse).toBeHidden();
  }
});
