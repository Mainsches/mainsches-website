import { describe, expect, it } from "vitest";
import { de } from "@/lib/i18n/dictionaries/de";
import { en } from "@/lib/i18n/dictionaries/en";

type Tree = Record<string, unknown>;

/** Collects "a.b.c" style paths for every leaf, treating arrays as leaves. */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return [prefix];
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Tree).flatMap(([key, child]) =>
      leafPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

function collectStrings(value: unknown, prefix = ""): [string, string][] {
  if (typeof value === "string") return [[prefix, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      collectStrings(item, `${prefix}[${index}]`),
    );
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Tree).flatMap(([key, child]) =>
      collectStrings(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

describe("i18n dictionaries", () => {
  it("expose the same key structure in both languages", () => {
    expect(leafPaths(de).sort()).toEqual(leafPaths(en).sort());
  });

  it("contain no empty strings", () => {
    for (const dict of [de, en]) {
      for (const [path, text] of collectStrings(dict)) {
        expect(text.trim(), `${dict.locale}:${path}`).not.toHaveLength(0);
      }
    }
  });

  it("keep interactive datasets in sync across languages", () => {
    expect(de.home.console.scenarios).toHaveLength(
      en.home.console.scenarios.length,
    );
    expect(de.workflowsPage.flow.steps).toHaveLength(
      en.workflowsPage.flow.steps.length,
    );
    expect(de.useCasesPage.switcher.cases).toHaveLength(
      en.useCasesPage.switcher.cases.length,
    );
    expect(de.home.faq.items).toHaveLength(en.home.faq.items.length);

    // Scenario ids and step counts must match so screenshots/tests stay stable.
    expect(de.home.console.scenarios.map((s) => s.id)).toEqual(
      en.home.console.scenarios.map((s) => s.id),
    );
    expect(de.home.console.scenarios.map((s) => s.steps.length)).toEqual(
      en.home.console.scenarios.map((s) => s.steps.length),
    );
    expect(de.workflowsPage.flow.steps.map((s) => s.id)).toEqual(
      en.workflowsPage.flow.steps.map((s) => s.id),
    );
    expect(de.useCasesPage.switcher.cases.map((c) => c.id)).toEqual(
      en.useCasesPage.switcher.cases.map((c) => c.id),
    );
    expect(de.servicesPage.offers.map((o) => o.id)).toEqual(
      en.servicesPage.offers.map((o) => o.id),
    );
    expect(
      de.useCasesPage.switcher.cases.map((c) =>
        Boolean("planned" in c && c.planned),
      ),
    ).toEqual(
      en.useCasesPage.switcher.cases.map((c) =>
        Boolean("planned" in c && c.planned),
      ),
    );
  });

  it("keeps the public use-case switcher to the three presented cases", () => {
    for (const dict of [de, en]) {
      expect(
        dict.useCasesPage.switcher.cases.map((item) => item.id),
        dict.locale,
      ).toEqual(["orders", "documents", "business-data"]);
      expect(
        dict.useCasesPage.switcher.cases.every(
          (item) => !("planned" in item && item.planned),
        ),
        dict.locale,
      ).toBe(true);
    }
  });

  it("features the local-AI offer first under its stable interest id", () => {
    for (const dict of [de, en]) {
      const featured = dict.servicesPage.offers.filter((o) => o.featured);
      expect(featured.map((o) => o.id), dict.locale).toEqual(["toolConsulting"]);
      expect(dict.servicesPage.offers[0]?.id, dict.locale).toBe("toolConsulting");
    }
  });

  it("gives every console scenario five steps and a decision", () => {
    for (const dict of [de, en]) {
      for (const scenario of dict.home.console.scenarios) {
        const where = `${dict.locale}:${scenario.id}`;
        expect(scenario.steps, where).toHaveLength(5);
        expect(scenario.decision.trim(), where).not.toHaveLength(0);
      }
    }
  });

  it("never names the automation vendor in public copy", () => {
    for (const dict of [de, en]) {
      for (const [path, text] of collectStrings(dict)) {
        expect(text, `${dict.locale}:${path}`).not.toMatch(/n8n/i);
      }
    }
  });

  it("keeps the verbatim hero in both languages", () => {
    expect(`${de.home.hero.titlePre} ${de.home.hero.titleGold}`).toBe(
      "Die Zukunft der KI ist lokal.",
    );
    expect(`${en.home.hero.titlePre} ${en.home.hero.titleGold}`).toBe(
      "The future of AI is local.",
    );
    expect(de.home.hero.eyebrow).toBe("Mainsches · Unsere Vision");
    expect(en.home.hero.eyebrow).toBe("Mainsches · Our vision");
  });

  it("has the six-step workflow pipeline", () => {
    expect(en.workflowsPage.flow.steps).toHaveLength(6);
    expect(en.workflowsPage.flow.steps.map((s) => s.id)).toEqual([
      "input",
      "intent",
      "scope",
      "workflow",
      "model",
      "output",
    ]);
  });
});
