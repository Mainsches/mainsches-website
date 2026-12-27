import { describe, expect, it } from "vitest";
import { localAiDe } from "@/lib/localAi/content/de";
import { localAiEn } from "@/lib/localAi/content/en";

function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      strings(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

const LOCALES = [
  ["de", localAiDe],
  ["en", localAiEn],
] as const;

describe("local-AI page content", () => {
  it("has the same structure in both languages, including list lengths", () => {
    expect(strings(localAiDe).map(([path]) => path).sort()).toEqual(
      strings(localAiEn).map(([path]) => path).sort(),
    );
  });

  for (const [locale, content] of LOCALES) {
    it(`${locale}: names no internal technology and leaves nothing empty`, () => {
      for (const [path, text] of strings(content)) {
        expect(text.trim(), path).not.toBe("");
        expect(text, path).not.toMatch(
          /n8n|ollama|qwen|llama|mistral|gemma|deepseek|\bgpt\b|\brag\b|embedding|vektor|vector|inferen/i,
        );
      }
    });

    it(`${locale}: makes no numeric performance or savings claims`, () => {
      for (const [path, text] of strings(content)) {
        expect(text, path).not.toMatch(/\d\s?%|\d+\s?x\b|\bCHF\b|€|\$/i);
      }
    });

    it(`${locale}: covers all nine comparison criteria and seven examples`, () => {
      expect(content.comparison.rows).toHaveLength(9);
      expect(content.applications.items).toHaveLength(7);
      expect(content.expertise.services).toHaveLength(4);
      expect(content.faq.items).toHaveLength(8);
    });
  }

  it("uses the agreed headlines", () => {
    expect(localAiDe.hero.titleLines.join(" ")).toBe(
      "Ihre Daten. Ihre Hardware. Ihre KI.",
    );
    expect(localAiEn.hero.titleLines.join(" ")).toBe(
      "Your data. Your hardware. Your AI.",
    );
  });

  it("follows Swiss spelling", () => {
    for (const [path, text] of strings(localAiDe)) {
      expect(text, path).not.toMatch(/ß|„|“/);
    }
  });
});
