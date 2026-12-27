import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { de } from "@/lib/i18n/dictionaries/de";
import { en } from "@/lib/i18n/dictionaries/en";
import {
  CONTENT_ROOT,
  getArticles,
  relatedArticles,
  toIndexEntry,
} from "@/lib/knowledge";
import { KNOWLEDGE_SERVICES } from "@/lib/knowledge/config";
import { serviceHref, serviceLabel } from "@/lib/knowledge/links";
import {
  currentDate,
  KnowledgeValidationError,
  loadKnowledge,
} from "@/lib/knowledge/loader";

const FIXTURES = path.resolve("tests/fixtures/knowledge");
const TODAY = "2026-06-01";

let root: string;
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "knowledge-"));
  fs.cpSync(FIXTURES, root, { recursive: true });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function change(file: string, from: string | RegExp, to: string) {
  const target = path.join(root, file);
  const before = fs.readFileSync(target, "utf8");
  const after = before.replace(from, () => to);
  expect(after, `${file} must contain ${from}`).not.toBe(before);
  fs.writeFileSync(target, after);
}

function append(file: string, text: string) {
  fs.appendFileSync(path.join(root, file), text);
}

function issues(): string[] {
  try {
    loadKnowledge(root, TODAY);
  } catch (error) {
    if (error instanceof KnowledgeValidationError) return error.issues;
    throw error;
  }
  return [];
}

const load = () => loadKnowledge(root, TODAY);
const byId = (id: string) => load().find((article) => article.id === id)!;

describe("loading", () => {
  it("returns published pairs, newest first", () => {
    expect(load().map((article) => article.id)).toEqual([
      "fixture-practice",
      "fixture-engineering",
      "fixture-benchmark",
    ]);
  });

  it("accepts a missing or empty content folder", () => {
    expect(loadKnowledge(path.join(root, "nowhere"), TODAY)).toEqual([]);
  });

  it("reads files with Windows line endings", () => {
    const file = path.join(root, "fixture-benchmark/de.md");
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf8").replace(/\r?\n/g, "\r\n"),
    );
    const { root: tree } = byId("fixture-benchmark").translations.de.body;
    expect(
      tree.children.filter((n) => n.type === "blockquote" && n.data?.callout),
    ).toHaveLength(5);
  });

  it("expands shared texts and calculates reading time and image size", () => {
    const article = byId("fixture-benchmark");
    expect(article.tags).toEqual([
      { de: "Testdaten", en: "Testdaten" },
      { de: "Messung", en: "Measurement" },
    ]);
    expect(article.cover).toEqual({
      file: "setup.png",
      src: "/knowledge-assets/fixture-benchmark/setup.png",
      width: 960,
      height: 540,
    });
    expect(article.translations.de.readingMinutes).toBe(1);
  });

  it("uses the calendar day in Switzerland", () => {
    expect(currentDate(new Date("2026-06-01T22:30:00Z"))).toBe("2026-06-02");
  });
});

describe("drafts", () => {
  it("may be incomplete and never leave the loader", () => {
    expect(JSON.stringify(load())).not.toMatch(/DRAFT-SECRET|geheim|draft/i);
  });

  it("disappear completely when an article is set back to draft", () => {
    change("fixture-engineering/article.yaml", "published", "draft");
    expect(load().map((a) => a.id)).not.toContain("fixture-engineering");
  });

  it("cannot be referenced by published articles", () => {
    change("fixture-practice/article.yaml", "status: published", "status: draft");
    expect(issues()).toEqual([
      'fixture-benchmark/article.yaml: related: article "fixture-practice" is still a draft',
      'fixture-benchmark/de.md: link "article:fixture-practice#details": article "fixture-practice" is still a draft',
      'fixture-benchmark/en.md: link "article:fixture-practice#details": article "fixture-practice" is still a draft',
    ]);
  });
});

describe("publishing validation", () => {
  it("requires both languages", () => {
    fs.rmSync(path.join(root, "fixture-engineering/en.md"));
    expect(issues()).toEqual([
      "fixture-engineering/en.md: required translation is missing; published articles need de.md and en.md",
    ]);
  });

  it("rejects duplicate slugs within a language", () => {
    change("fixture-engineering/de.md", "test-entwicklung", "test-praxis");
    expect(issues()).toEqual([
      'fixture-practice/de.md: slug: "test-praxis" is already used by fixture-engineering/de.md',
    ]);
  });

  it("allows the same slug in different languages", () => {
    change("fixture-engineering/de.md", "test-entwicklung", "test-engineering");
    expect(issues()).toEqual([]);
  });

  it("rejects duplicate identities", () => {
    change(
      "fixture-practice/article.yaml",
      "id: fixture-practice",
      "id: fixture-engineering",
    );
    expect(issues()).toContain(
      'fixture-practice/article.yaml: id: "fixture-engineering" is already used by fixture-engineering/',
    );
  });

  it("detects swapped language files", () => {
    change("fixture-practice/de.md", "locale: de", "locale: en");
    expect(issues()).toEqual([
      'fixture-practice/de.md: locale: is "en" but the file name says "de"',
    ]);
  });

  it.each([
    ["category: practice", "category: news", /article\.yaml: category: /],
    ["type: insight", "type: rumour", /article\.yaml: type: /],
    ["type: insight", "type: insight\nservices: [consulting]", /services\.0: /],
    ["type: insight", "type: insight\nauthor: Somebody", /metadata: .*author/],
    ["type: insight", "type: insight\nlinkedinUrl: https://example.com/x", /linkedinUrl: /],
    ["type: insight", "type: insight\ncover: ../../secret.png", /cover: /],
    ["type: insight", "type: insight\nrelated: [nope]", /related: article "nope" does not exist/],
    ["type: insight", "type: insight\nrelated: [fixture-practice]", /cannot reference itself/],
    ["status: published", "status: online", /status: must be "draft" or "published"/],
    ["2026-01-20", "2026-02-30", /publishedAt: expected an existing date/],
    ["2026-01-20", "20.01.2026", /publishedAt: /],
    ["2026-01-20", "2026-06-02", /publishedAt: 2026-06-02 is in the future/],
    ["2026-01-20", "2026-01-20\nupdatedAt: 2026-01-19", /updatedAt: .* is before publishedAt/],
    ["2026-01-20", "2026-01-20\nupdatedAt: 2026-07-01", /updatedAt: .* is in the future/],
  ])("article.yaml: %s → %s", (from, to, expected) => {
    change("fixture-practice/article.yaml", from, to);
    const found = issues();
    expect(found.length).toBeGreaterThan(0);
    expect(found.join("\n")).toMatch(expected);
    expect(found.join("\n")).toContain("fixture-practice/article.yaml");
  });

  it.each([
    ["slug: test-praxis", "slug: Test Praxis", /slug: use lowercase/],
    ["slug: test-praxis", "slug: ../test", /slug: use lowercase/],
    [/description: .*/, "description: zu kurz", /description: /],
    [/title: .*/, `title: ${"Langer Titel ".repeat(6)}`, /seoTitle: browser title/],
    [/---\n/, "", /frontmatter between two --- lines is missing/],
  ])("de.md: %s → %s", (from, to, expected) => {
    change("fixture-practice/de.md", from, to);
    expect(issues().join("\n")).toMatch(expected);
  });

  it.each([
    ["<script>alert(1)</script>", /raw HTML is not allowed/],
    ["Text <b>fett</b>", /raw HTML is not allowed/],
    ["[x](javascript:alert(1))", /link target "javascript:alert\(1\)" is not allowed/],
    ["[x](data:text/html,x)", /is not allowed/],
    ["[x](http://example.com)", /is not allowed/],
    ["[x](//example.com)", /is not allowed/],
    ["[x](https://user:pw@example.com)", /is not allowed/],
    ["[x][ref]\n\n[ref]: javascript:alert(1)", /is not allowed/],
    ["[x](article:missing)", /article "missing" does not exist/],
    ["[x](article:fixture-engineering#nope)", /no such heading in the target/],
    ["[x](#nope)", /no such heading in this article/],
    ["[x](/de/gibt-es-nicht)", /not a page of the de site/],
    ["[x](/en/product)", /not a page of the de site/],
    ["[x](service:nope)", /unknown service/],
    ["[x](source:nope)", /not listed under sources/],
    ["![Bild](https://example.com/a.png)", /must be a local file/],
    ["![Bild](assets/../../x.png)", /must be a local file/],
    ["![Bild](assets/missing.png)", /asset "assets\/missing.png" does not exist/],
    ["![](assets/a.png)", /needs an alternative text/],
    ["# Zweiter Haupttitel", /only h1/],
    ["#### Sprung", /heading level skipped/],
    ["## Eins {#a}\n\n## Zwei {#a}", /duplicate heading anchor/],
    ["> [!TIP]\n> Text", /unknown callout \[!TIP\]/],
    ["| a |\n| --- |\n| b |", /table needs a caption/],
    ["Fussnote[^x]", /footnote reference without a matching definition/],
    ["[^x]: nie benutzt", /footnote \[\^x\] is never referenced/],
    ["```chart\ntitle: x\n```", /chart\.unit: /],
    ["```chart\ntitle: x\nunit: y\nnote: z\ndata:\n  - { label: a, value: viel }\n  - { label: b, value: 2 }\n```", /chart\.data\.0\.value: /],
  ])("Markdown: %s", (markdown, expected) => {
    append("fixture-practice/de.md", `\n${markdown}\n`);
    expect(issues().join("\n")).toMatch(expected);
  });

  it("names the line of a problem", () => {
    append("fixture-practice/de.md", "\n<i>x</i>\n");
    const lines = fs
      .readFileSync(path.join(root, "fixture-practice/de.md"), "utf8")
      .split("\n");
    expect(issues()[0]).toContain(
      `fixture-practice/de.md:${lines.indexOf("<i>x</i>") + 1}: `,
    );
  });

  it("requires equal chart values and key findings in both languages", () => {
    change("fixture-benchmark/en.md", "42.5", "43.5");
    change("fixture-benchmark/en.md", /  - Second invented finding\.\n/, "");
    expect(issues()).toEqual([
      "fixture-benchmark: keyFindings: de.md and en.md need the same number of entries",
      "fixture-benchmark: chart: values in de.md and en.md differ",
    ]);
  });

  it("rejects files that are not images", () => {
    fs.writeFileSync(path.join(root, "fixture-benchmark/assets/setup.png"), "x");
    expect(issues().join("\n")).toMatch(/is not a readable image/);
  });

  it("reports all problems of all articles at once", () => {
    change("fixture-practice/article.yaml", "category: practice", "category: x");
    change("fixture-engineering/article.yaml", "type: insight", "type: x");
    const text = issues().join("\n");
    expect(text).toContain("fixture-practice/");
    expect(text).toContain("fixture-engineering/");
  });
});

describe("related articles", () => {
  it("prefers the manual selection", () => {
    const related = relatedArticles(byId("fixture-benchmark"), load());
    expect(related.map((a) => a.id)).toEqual(["fixture-practice"]);
  });

  it("falls back to shared tags and never lists the article itself", () => {
    const all = load();
    const related = relatedArticles(byId("fixture-practice"), all);
    expect(related.map((a) => a.id)).toEqual(["fixture-benchmark"]);
  });

  it("stays empty without any overlap", () => {
    change("fixture-practice/article.yaml", "[Testdaten]", "[Einzigartig]");
    expect(relatedArticles(byId("fixture-practice"), load())).toEqual([]);
  });
});

describe("services", () => {
  it("every identifier resolves to an existing page in both languages", () => {
    for (const dict of [de, en]) {
      for (const service of KNOWLEDGE_SERVICES) {
        expect(serviceHref(service, dict.locale)).toMatch(
          dict.locale === "de"
            ? /^\/de\/(lokale-ki|angebot)(#|$)/
            : /^\/en\/(local-ai|services)(#|$)/,
        );
        expect(serviceLabel(service, dict)).not.toBe(dict.nav.services);
      }
    }
  });
});

describe("repository content", () => {
  it("is valid and contains no test data", () => {
    expect(CONTENT_ROOT).toBe(path.resolve("content/knowledge"));
    const articles = getArticles();
    expect(articles.length).toBeGreaterThan(0);
    expect(JSON.stringify(articles)).not.toMatch(/fixture|n8n/i);
  });

  it("follows Swiss spelling and sends no article text to the browser", () => {
    for (const article of getArticles()) {
      expect(JSON.stringify(article.translations.de)).not.toMatch(/ß|„/);
      expect(Object.keys(toIndexEntry(article, de)).sort()).toEqual([
        "category",
        "date",
        "dateIso",
        "href",
        "id",
        "readingTime",
        "summary",
        "tags",
        "title",
      ]);
    }
  });

  it("the template is a draft and valid once published", () => {
    const id = "knowledge-article-template";
    fs.rmSync(root, { recursive: true });
    fs.cpSync(`docs/${id}`, path.join(root, id), { recursive: true });
    expect(load()).toEqual([]);
    change(`${id}/article.yaml`, "status: draft", "status: published");
    expect(issues()).toEqual([]);
    expect(load()).toHaveLength(1);
  });
});
