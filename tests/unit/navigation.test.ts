import { describe, expect, it } from "vitest";
import { de } from "@/lib/i18n/dictionaries/de";
import { en } from "@/lib/i18n/dictionaries/en";
import {
  isGroupActive,
  isNavGroup,
  primaryNavigation,
} from "@/lib/navigation";

describe("primary navigation", () => {
  it("lists the entries in order with localized targets", () => {
    const flatten = (dict: typeof de | typeof en) =>
      primaryNavigation(dict).map((entry) =>
        isNavGroup(entry)
          ? [entry.label, entry.children.map((c) => [c.label, c.href])]
          : [entry.label, entry.href],
      );

    expect(flatten(de)).toEqual([
      [
        "Mainsches Hub",
        [
          ["Produktübersicht", "/de/product"],
          ["Workflows", "/de/workflows"],
          ["Sicherheit", "/de/security"],
          ["Anwendungsfälle", "/de/use-cases"],
        ],
      ],
      ["Lokale KI", "/de/lokale-ki"],
      ["Wissen", "/de/wissen"],
      ["Angebot", "/de/angebot"],
      ["Pilotprogramm", "/de/pilot-program"],
    ]);
    expect(flatten(en)).toEqual([
      [
        "Mainsches Hub",
        [
          ["Product overview", "/en/product"],
          ["Workflows", "/en/workflows"],
          ["Security", "/en/security"],
          ["Use cases", "/en/use-cases"],
        ],
      ],
      ["Local AI", "/en/local-ai"],
      ["Insights", "/en/insights"],
      ["Services", "/en/services"],
      ["Pilot program", "/en/pilot-program"],
    ]);
  });

  it("marks the group active only on its own pages", () => {
    const group = primaryNavigation(de).find(isNavGroup)!;
    expect(isGroupActive(group, "/de/security")).toBe(true);
    expect(isGroupActive(group, "/de")).toBe(false);
    expect(isGroupActive(group, "/de/angebot")).toBe(false);
  });
});
