"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import {
  filterEntries,
  KNOWLEDGE_CATEGORIES,
  type KnowledgeCategory,
  type KnowledgeIndexEntry,
} from "@/lib/knowledge/config";

/**
 * Article list with local search. The server renders the complete list, so it
 * is readable without JavaScript; only then are the controls hidden.
 */
export function KnowledgeExplorer({
  entries,
  featuredId,
  featured,
  dict,
}: {
  entries: KnowledgeIndexEntry[];
  featuredId?: string;
  /** Shown above the list as long as nothing is filtered. */
  featured?: ReactNode;
  dict: Dictionary["knowledge"];
}) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<KnowledgeCategory | null>(null);

  const filtering = query.trim() !== "" || category !== null;
  const results = filtering
    ? filterEntries(entries, query, category, dict.categories)
    : entries.filter((entry) => entry.id !== featuredId);
  const categories = KNOWLEDGE_CATEGORIES.filter((id) =>
    entries.some((entry) => entry.category === id),
  );

  const reset = () => {
    setQuery("");
    setCategory(null);
  };

  return (
    <>
      {/* Searching a single article would be pointless. */}
      {entries.length > 1 ? (
        <div
          role="search"
          className="requires-js flex flex-col gap-5 border-b border-line py-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor={searchId} className="sr-only">
              {dict.searchLabel}
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-faint"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={dict.searchPlaceholder}
              autoComplete="off"
              className="min-h-11 w-full rounded-control border border-line-strong bg-inset pr-4 pl-10 text-base text-ink placeholder:text-ink-faint"
            />
          </div>
          {categories.length > 1 ? (
            <div
              role="group"
              aria-label={dict.filterLabel}
              className="flex flex-wrap gap-x-6 gap-y-1"
            >
              {[null, ...categories].map((id) => (
                <button
                  key={id ?? "all"}
                  type="button"
                  aria-pressed={category === id}
                  onClick={() => setCategory(id)}
                  className={`min-h-11 cursor-pointer text-sm font-medium underline-offset-8 transition-colors duration-200 ${
                    category === id
                      ? "text-ink underline decoration-gold"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {id ? dict.categories[id] : dict.filterAll}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <p role="status" className="sr-only">
        {filtering
          ? results.length === 1
            ? dict.resultOne
            : dict.resultMany.replace("{count}", String(results.length))
          : ""}
      </p>

      {filtering ? null : featured}

      {results.length > 0 ? (
        <section aria-labelledby={`${searchId}-list`}>
          <h2
            id={`${searchId}-list`}
            className={
              filtering
                ? "sr-only"
                : "pt-12 pb-5 font-display text-xl font-medium text-ink"
            }
          >
            {dict.latest}
          </h2>
          <ul className={filtering ? "" : "border-t border-line"}>
            {results.map((entry) => (
              <li
                key={entry.id}
                className="group relative grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-[14rem_minmax(0,1fr)]"
              >
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-faint lg:flex-col">
                  <span className="text-gold-soft">
                    {dict.categories[entry.category]}
                  </span>
                  <time dateTime={entry.dateIso}>{entry.date}</time>
                  <span>{entry.readingTime}</span>
                </div>
                <div className="max-w-3xl">
                  <h3 className="font-display text-xl font-medium tracking-tight text-pretty wrap-break-word text-ink sm:text-2xl">
                    {/* The link covers the whole row. */}
                    <Link
                      href={entry.href}
                      className="transition-colors duration-200 group-hover:text-gold-soft after:absolute after:inset-0"
                    >
                      {entry.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-pretty text-ink-soft">
                    {entry.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : filtering ? (
        <div className="flex flex-col items-start gap-4 py-16">
          <p className="text-lg text-ink-soft">{dict.noResults}</p>
          <button
            type="button"
            onClick={reset}
            className="min-h-11 cursor-pointer text-sm font-semibold text-gold-soft hover:text-gold"
          >
            {dict.reset}
          </button>
        </div>
      ) : entries.length === 0 ? (
        <p className="py-16 text-lg text-ink-soft">{dict.empty}</p>
      ) : null}
    </>
  );
}
