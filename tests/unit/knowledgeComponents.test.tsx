import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArticleBody } from "@/components/knowledge/ArticleBody";
import { KnowledgeExplorer } from "@/components/knowledge/KnowledgeExplorer";
import { ShareActions } from "@/components/knowledge/ShareActions";
import { de } from "@/lib/i18n/dictionaries/de";
import { en } from "@/lib/i18n/dictionaries/en";
import { toIndexEntry } from "@/lib/knowledge";
import { loadKnowledge } from "@/lib/knowledge/loader";

const articles = loadKnowledge(
  path.resolve("tests/fixtures/knowledge"),
  "2026-06-01",
);
const benchmark = articles.find((a) => a.id === "fixture-benchmark")!;

describe("ArticleBody", () => {
  const show = (dict: typeof de | typeof en) =>
    render(
      <ArticleBody body={benchmark.translations[dict.locale].body} dict={dict} />,
    ).container;

  it("creates unique, stable heading anchors that match the contents list", () => {
    const container = show(de);
    const ids = [...container.querySelectorAll("h2[id], h3[id]")]
      .map((heading) => heading.id)
      .filter((id) => !id.startsWith("article--"));
    expect(ids).toEqual(["fragestellung", "ergebnisse", "fragestellung-2"]);
    expect(ids).toEqual(benchmark.translations.de.body.toc.map((t) => t.id));
    expect(container.textContent).not.toContain("{#");
  });

  it("resolves internal links to localized addresses", () => {
    show(de);
    const href = (name: string) =>
      screen.getByRole("link", { name }).getAttribute("href");
    expect(href("Praxisbeitrag")).toBe("/de/wissen/test-praxis#details");
    expect(href("Eignungscheck")).toBe("/de/lokale-ki#assessment");
    expect(href("Quelle 1")).toBe("#source--example");
    expect(href("Sicherheit")).toBe("/de/security");
  });

  it("opens external links safely and announces the new tab", () => {
    show(en);
    const link = screen.getByRole("link", { name: /^Link/ });
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAccessibleName(
      expect.stringContaining(en.common.externalLinkHint),
    );
  });

  it("does not show the table scroll hint when content fits", () => {
    show(en);
    expect(screen.queryByText(en.knowledge.article.tableScrollHint)).toBeNull();
  });

  it("renders captioned tables with column headers and alignment", () => {
    show(en);
    const table = screen.getByRole("table", {
      name: "Invented values per variant",
    });
    expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
    expect(within(table).getByRole("cell", { name: "1.5" })).toHaveClass(
      "text-right",
    );
  });

  it("renders charts as a readable data table with proportional bars", () => {
    const container = show(de);
    const table = screen.getByRole("table", { name: /Durchsatz/ });
    expect(
      within(table)
        .getAllByRole("row")
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(["Variante A42.5", "Variante B21.25"]);
    const bars = [...container.querySelectorAll<HTMLElement>("[style*=width]")];
    expect(bars.map((bar) => bar.style.width)).toEqual(["100%", "50%"]);
    expect(screen.getByText("Testdaten, keine Messung.")).toBeVisible();
  });

  it("labels every kind of statement", () => {
    show(de);
    const { measured, observation, interpretation, hypothesis, limitation } =
      de.knowledge.article.callouts;
    for (const name of [measured, observation, interpretation, hypothesis, limitation]) {
      expect(screen.getByRole("note", { name })).toBeVisible();
    }
  });

  it("links repeated footnotes in both directions with unique ids", () => {
    const container = show(de);
    const ids = [...container.querySelectorAll("[id]")].map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(
      expect.arrayContaining(["noteref--1", "noteref--1-2", "note--1"]),
    );
  });

  it("renders images with size, alternative text and caption", () => {
    show(de);
    const image = screen.getByRole("img", { name: "Testaufbau als Streifen" });
    expect(image).toHaveAttribute("width", "960");
    expect(screen.getByText("Abbildung mit Bildunterschrift").tagName).toBe(
      "FIGCAPTION",
    );
  });

  it("outputs no scripts, event handlers or script addresses", () => {
    const html = show(de).innerHTML;
    expect(html).not.toMatch(/<script|<iframe|javascript:|\son\w+=/i);
  });
});

describe("KnowledgeExplorer", () => {
  const entries = articles.map((article) => toIndexEntry(article, de));
  const t = de.knowledge;
  const show = (list = entries, featuredId?: string) =>
    render(
      <KnowledgeExplorer
        entries={list}
        featuredId={featuredId}
        featured={featuredId ? <p>FEATURED</p> : null}
        dict={t}
      />,
    );
  const titles = () =>
    screen.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);

  it("lists each article once and leaves out the featured one", () => {
    show(entries, "fixture-benchmark");
    expect(screen.getByText("FEATURED")).toBeVisible();
    expect(titles()).toEqual(["Testdaten: Büroablauf", "Testdaten: Werkzeugbau"]);
  });

  it("lists everything when nothing is featured", () => {
    show();
    expect(titles()).toHaveLength(3);
  });

  it("hides search and filters for a single article", () => {
    show(entries.slice(0, 1));
    expect(screen.queryByRole("search")).toBeNull();
    expect(titles()).toHaveLength(1);
  });

  it("shows a message when there are no articles", () => {
    show([]);
    expect(screen.getByText(t.empty)).toBeVisible();
  });

  it("offers only categories that contain articles", () => {
    show();
    const group = screen.getByRole("group", { name: t.filterLabel });
    expect(
      within(group)
        .getAllByRole("button")
        .map((b) => b.textContent),
    ).toEqual(["Alle", "Benchmarks", "Engineering", "Praxis"]);
  });

  it("filters by category and finds the featured article too", async () => {
    show(entries, "fixture-benchmark");
    const button = screen.getByRole("button", { name: "Benchmarks" });
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByText("FEATURED")).toBeNull();
    expect(titles()).toEqual([benchmark.translations.de.title]);
    expect(screen.getByRole("status")).toHaveTextContent(t.resultOne);
  });

  it.each([
    ["title, ignoring accents and case", "BUROABLAUF", 1],
    ["summary", "werkzeugen", 1],
    ["tag", "messung", 2],
    ["category", "praxis", 1],
    ["several terms", "testdaten entwicklung", 1],
  ])("searches by %s", async (_label, query, count) => {
    show();
    await userEvent.type(screen.getByRole("searchbox", { name: t.searchLabel }), query);
    expect(titles()).toHaveLength(count);
  });

  it("explains empty results and resets", async () => {
    show();
    await userEvent.type(screen.getByRole("searchbox"), "xyz");
    expect(screen.getByText(t.noResults)).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: t.reset }));
    expect(titles()).toHaveLength(3);
  });
});

describe("ShareActions", () => {
  const url = "https://mainsches.com/en/insights/x";
  const t = en.knowledge.article;
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, "share");
  });
  const show = () => render(<ShareActions url={url} title="Title" dict={t} />);

  it("copies the canonical address and confirms it", async () => {
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: t.copyLink }));
    expect(await navigator.clipboard.readText()).toBe(url);
    expect(screen.getByRole("status")).toHaveTextContent(t.copied);
  });

  it("says so when copying is not possible", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error());
    show();
    await user.click(screen.getByRole("button", { name: t.copyLink }));
    expect(screen.getByRole("status")).toHaveTextContent(t.copyFailed);
  });

  it("shares on LinkedIn through a plain link", () => {
    show();
    expect(
      screen.getByRole("link", { name: t.shareLinkedIn }),
    ).toHaveAttribute(
      "href",
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    );
  });

  it("offers native sharing only where the browser supports it", async () => {
    const { unmount } = show();
    expect(screen.queryByRole("button", { name: t.shareNative })).toBeNull();
    unmount();

    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    show();
    await userEvent.click(screen.getByRole("button", { name: t.shareNative }));
    expect(share).toHaveBeenCalledWith({ title: "Title", url });
  });
});
